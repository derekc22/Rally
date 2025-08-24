class TicketAPIFeatures {

    constructor(queryObj, queryStr) {
      this.queryObj = queryObj;   // Mongoose query (e.g. Ticket.find())
      this.queryStr = queryStr;   // Express query string (e.g. req.query)
      this.populateMatch = {};    // Will store filters that apply to the nested 'game' doc
    }
  
    filter() {
      // Make a copy so we can safely delete special fields
      let queryStrObj = { ...this.queryStr };
  
      // Exclude these from the top-level filtering
      const excludedFields = ['page', 'sort', 'limit', 'fields'];
      excludedFields.forEach((field) => delete queryStrObj[field]);
  
      // Format comparison operators (gte, gt, lte, lt) into MongoDB syntax
      let excludedQueryStr = JSON.stringify(queryStrObj);
      let formattedQueryStr = excludedQueryStr.replace(/\b(gte|gt|lte|lt)\b/g, (match) => `$${match}`);
      let formattedQueryStrObj = JSON.parse(formattedQueryStr);
  
      // If the user wants to search by slug *within* the nested 'game' doc, grab it and set up a regex match. Remove it from the top-level query so we don't search Ticket's own fields for 'slug'.
      if (formattedQueryStrObj.slug) {
        this.populateMatch.slug = {
          $regex: formattedQueryStrObj.slug,
          $options: 'i'
        };
        delete formattedQueryStrObj.slug; // Remove from top-level filter
      }

      if (formattedQueryStrObj.school) {
        this.populateMatch.school = formattedQueryStrObj.school;
        delete formattedQueryStrObj.school; // Remove from top-level filter
      }

      if (formattedQueryStrObj.sport) {
        this.populateMatch.sport = formattedQueryStrObj.sport;
        delete formattedQueryStrObj.sport; // Remove from top-level filter
      }
  
      // Finally, apply remaining filters to Ticket
      this.queryObj = this.queryObj.find(formattedQueryStrObj);
  
      return this;
    }
  
    sort() {
      if (this.queryStr.sort) {
        let sortBy = this.queryStr.sort.split(',').join(' ');
        this.queryObj = this.queryObj.sort(sortBy);
      } else {
        this.queryObj = this.queryObj.sort('game');
      }
      return this;
    }
  
    limitFields() {
      if (this.queryStr.fields) {
        let fields = this.queryStr.fields.split(',').join(' ');
        this.queryObj = this.queryObj.select(fields);
      } else {
        this.queryObj = this.queryObj.select('-__v');
      }
      return this;
    }
  
    paginate() {
      let page = Number(this.queryStr.page) || 1;
      let limit = Number(this.queryStr.limit) || 100;
      let skip = (page - 1) * limit;
      this.queryObj = this.queryObj.skip(skip).limit(limit);
      return this;
    }
  
    /**
     *  Conditionally populate the 'game' sub-document
     *  if we detected any nested filters in `this.populateMatch`.
     */
    populateIfNeeded() {
    //   if (Object.keys(this.populateMatch).length > 0) {
        this.queryObj = this.queryObj.populate({
          path: 'game',
          match: this.populateMatch,
        });
    //   }
      return this;
    }
  }
  
  module.exports = TicketAPIFeatures;
  