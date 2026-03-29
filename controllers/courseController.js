const Course = require('../models/course');

exports.getAll = async (req, res) => {
    const data = await Course.find();
    res.json(data);
};

exports.getOne = async (req, res) => {
    const data = await Course.findById(req.params.id);
    res.json(data);
};

exports.create = async (req, res) => {
    const data = await Course.create(req.body);
    res.json(data);
};

exports.update = async (req, res) => {
    const data = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(data);
};

exports.delete = async (req, res) => {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Deleted' });
};