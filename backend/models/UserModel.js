import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
        },
        email: {
            type: String,
            unique: true,
        },
        password: {
            type: String,
        },
        role: {
            type: String,
            enum: [
                'SUPER_ADMIN',
                'ORG_ADMIN',
                'END_USER'
            ]
        },
         organizationId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Organization'
         }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

export default User;