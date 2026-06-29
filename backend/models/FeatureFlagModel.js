import mongoose from "mongoose";

const featureSchema = new mongoose.Schema(
    {
        featureKey: {
            type: String,
            required: true,
        },
        enabled: {
            type: Boolean,
            required: false,
        },
        organizationId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Organization",
        }
    },
    {
        timestamps: true,
    }
);

const FeatureFlag = mongoose.model("FeatureFlag", featureSchema);

export default FeatureFlag;