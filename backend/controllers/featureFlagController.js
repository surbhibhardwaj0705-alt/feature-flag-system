import FeatureFlag from "../models/FeatureFlagModel.js";


export const checkFeature = async (req, res) =>{
 const { featureKey } = req.body;

  const feature = await FeatureFlag.findOne({
    organizationId: req.user.organizationId,
    featureKey
  });

  if (!feature) {
    return res.json({
      enabled: false
    });
  }

  res.json({
    enabled: feature.enabled
  });

};

// Create Feature
export const createFeature = async (req, res) => {
  const feature = await FeatureFlag.create({
      featureKey: req.body.featureKey,
      enabled: req.body.enabled,
      organizationId:
         req.user.organizationId,
    });

  res.status(201).json(feature);
};

// Get Features
export const getFeatures = async (req, res) => {
  try {

    const features = await FeatureFlag.find({
      organizationId:  req.user.organizationId
    });

    res.json(features);

  } catch (error) {

    console.error("GET FEATURES ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
};

// Update Feature
export const updateFeature = async (req,res) => {
   try {
  const feature = await FeatureFlag.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
      if (!feature) {
      return res.status(404).json({
        message: "Feature not found"
      });
    }

  res.json(feature);
   } catch (error) {

    console.log("UPDATE ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
};

// Delete Feature
export const deleteFeature = async (req,res) => {
  try{
  const feature = await FeatureFlag.findByIdAndDelete(
    req.params.id
  );
 if (!feature) {
      return res.status(404).json({
        message: "Feature not found"
      });
    }
  res.json({
    message: "Feature Deleted Successfully",
  });
  } catch (error) {

    console.log("DELETE ERROR:", error);

    res.status(500).json({
      message: error.message
    });

  }
};