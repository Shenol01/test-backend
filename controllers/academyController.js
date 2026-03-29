const Academy = require('../models/academy');

exports.getAll = async (req, res) => {
    const data = await Academy.find();
    res.json(data);
};

exports.create = async (req, res) => {
    const data = await Academy.create(req.body);
    res.json(data);
};

exports.update = async (req, res) => {
    const data = await Academy.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(data);
};

exports.delete = async (req, res) => {
    await Academy.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
};