class ProductAPIFeatures {
    
    constructor(query, queryStr) {
      this.query = query;
      this.queryStr = queryStr;
    }

    filter() {
        //# EXCLUDE SPECIAL FIELDS
        let queryObj = {...this.queryStr};
        let excludedFields = ["page", "sort", "limit", "fields"];
        excludedFields.forEach(element => delete queryObj[element]);

        //# FORMAT COMPARISON OPERATORS
        let excludedQueryStr = JSON.stringify(queryObj);
        let formattedQueryStr = excludedQueryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);
        let formattedQueryObj = JSON.parse(formattedQueryStr)

        ///# SEARCH DATABASE WITH REGEX
        if (formattedQueryObj.slug) {formattedQueryObj.slug = { $regex: formattedQueryObj.slug, $options: 'i' }}
        this.query = this.query.find(formattedQueryObj);
  
        //# SEARCH DATABASE
        // this.query = this.query.find(formattedQueryObj);

        return this;
    }
  
    //# SORT QUERY RESULTS
    sort() {
        if (this.queryStr.sort) {
            let sortBy = this.queryStr.sort.split(",").join(" ");
            this.query = this.query.sort(sortBy);
        } else {
            this.query = this.query.sort('-date');
        }
        return this;
    }
  
    //# LIMIT FIELDS
    limitFields() {
        if (this.queryStr.fields) {
            let fields = this.queryStr.fields.split(",").join(" ")
            this.query = this.query.select(fields);
        } else {
            this.query = this.query.select("-__v");
        }
        return this;
    }
  
    //# PAGINATION
    paginate() {
        let page = Number(this.queryStr.page) || 1;
        let limit = Number(this.queryStr.limit) || 100;
        let skip = (page - 1) * limit;
        this.query = this.query.skip(skip).limit(limit);
        return this;
    }
  }



  module.exports = ProductAPIFeatures