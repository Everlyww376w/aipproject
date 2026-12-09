
var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var pumaSchema = new Schema({
    title: String,
    nick: {
        type: String,
        unique: true,
        required: true
    },
    avatar: String,
    desc: String,
    created: {
        type: Date,
        default: Date.now
    }
});

module.exports.Puma = mongoose.model("Puma", pumaSchema);
