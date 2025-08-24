class GameAPIFeatures {
    
    constructor(queryObj, queryStr) {
      this.queryObj = queryObj;
      this.queryStr = queryStr;
    }

    filter() {
        //# EXCLUDE SPECIAL FIELDS
        let queryStrObj = {...this.queryStr};
        let excludedFields = ["page", "sort", "limit", "fields"];
        excludedFields.forEach(element => delete queryStrObj[element]);

        //# FORMAT COMPARISON OPERATORS
        let excludedQueryStr = JSON.stringify(queryStrObj);
        let formattedQueryStr = excludedQueryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
        let formattedQueryStrObj = JSON.parse(formattedQueryStr)

        ///# SEARCH DATABASE WITH REGEX
        if (formattedQueryStrObj.slug) {formattedQueryStrObj.slug = { $regex: formattedQueryStrObj.slug, $options: 'i' }}
        this.queryObj = this.queryObj.find(formattedQueryStrObj);
  
        //# SEARCH DATABASE
        // this.queryObj = this.queryObj.find(formattedQueryObj);

        return this;
    }
  
    //# SORT QUERY RESULTS
    sort() {
        if (this.queryStr.sort) {
            let sortBy = this.queryStr.sort.split(",").join(" ");
            this.queryObj = this.queryObj.sort(sortBy);
        } else {
            this.queryObj = this.queryObj.sort('-date');
        }
        return this;
    }
  
    //# LIMIT FIELDS
    limitFields() {
        if (this.queryStr.fields) {
            let fields = this.queryStr.fields.split(",").join(" ")
            this.queryObj = this.queryObj.select(fields);
        } else {
            this.queryObj = this.queryObj.select("-__v");
        }
        return this;
    }
  
    //# PAGINATION
    paginate() {
        let page = Number(this.queryStr.page) || 1;
        let limit = Number(this.queryStr.limit) || 100;
        let skip = (page - 1) * limit;
        this.queryObj = this.queryObj.skip(skip).limit(limit);
        return this;
    }
  }



  module.exports = GameAPIFeatures