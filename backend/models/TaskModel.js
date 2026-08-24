import {Schema, model} from 'mongoose';

const TaskSchema = new Schema({

    title:{
        type: String,
        required: true,
    },
    description:{
        type: String,   
    },
    completed:{
        type: Boolean,
        default: false,
    },
    createdAt:{
        type: Date,
        default: Date.now,
    },
    createdBy:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

},{timestamps:true});

const Task = model('Task', TaskSchema);

export default Task;