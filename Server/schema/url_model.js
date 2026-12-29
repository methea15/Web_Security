import mongoose from "mongoose";
const urlSchema = new mongoose.Schema({
    url: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['safe', 'malicious'],
        required: true
    },
    checked_at: {
        type: Date,
        default: Date.now,
    },
    details: {
        description: {type: String},
        analysis: {
            protocol: {
                type: String,
                enum: ['HTTP', 'HTTPS']
            },
            domain: {
                name: {type: String}, 
                message: {type:String}
            }},
        source: {
            google: {
                threatTypes: [String]
            },
            virusTotal: [{
                engine_name: String,
                category: String,
                result: String
            }]},
    }
});
urlSchema.index({ url: 1, checked_at: -1 });
const UrlCheck = mongoose.model('UrlCheck', urlSchema)
export default UrlCheck