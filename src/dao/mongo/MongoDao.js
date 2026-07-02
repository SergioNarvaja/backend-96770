export default class MongoDao {
  constructor(model) {
    this.model = model;
  }

  getAll = async () => this.model.find();

  getBy = async (params) => this.model.findOne(params);

  getById = async (id) => this.model.findById(id);

  save = async (doc) => this.model.create(doc);

  update = async (id, doc) => this.model.findByIdAndUpdate(id, doc, { new: true });

  delete = async (id) => this.model.findByIdAndDelete(id);
}
