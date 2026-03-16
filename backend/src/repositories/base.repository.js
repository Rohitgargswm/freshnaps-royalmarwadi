// Base Repository with common CRUD operations
class BaseRepository {
  constructor(model) {
    this.model = model;
  }

  async findAll(filter = {}, options = {}) {
    const { sort = '-createdAt', limit = 20, skip = 0, populate = '', select = '' } = options;
    return this.model
      .find(filter)
      .sort(sort)
      .limit(limit)
      .skip(skip)
      .populate(populate)
      .select(select);
  }

  async findById(id, populate = '') {
    return this.model.findById(id).populate(populate);
  }

  async findOne(filter, populate = '') {
    return this.model.findOne(filter).populate(populate);
  }

  async create(data) {
    return this.model.create(data);
  }

  async updateById(id, data) {
    return this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  }

  async deleteById(id) {
    return this.model.findByIdAndDelete(id);
  }

  async count(filter = {}) {
    return this.model.countDocuments(filter);
  }
}

export default BaseRepository;
