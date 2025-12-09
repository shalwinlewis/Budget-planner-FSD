const mongoose = require('mongoose');

const sharedGroupSchema = new mongoose.Schema({
    groupName: {
        type: String,
        required: [true, 'Please provide a group name'],
        trim: true,
    },
    members: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    admin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Index on members for fast lookup
sharedGroupSchema.index({ members: 1 });

// Method to check if user is a member
sharedGroupSchema.methods.isMember = function (userId) {
    return this.members.some((memberId) => memberId.toString() === userId.toString());
};

// Method to check if user is admin
sharedGroupSchema.methods.isAdmin = function (userId) {
    return this.admin.toString() === userId.toString();
};

// Method to add member
sharedGroupSchema.methods.addMember = function (userId) {
    if (!this.isMember(userId)) {
        this.members.push(userId);
    }
};

// Method to remove member
sharedGroupSchema.methods.removeMember = function (userId) {
    this.members = this.members.filter(
        (memberId) => memberId.toString() !== userId.toString()
    );
};

module.exports = mongoose.model('SharedGroup', sharedGroupSchema);
