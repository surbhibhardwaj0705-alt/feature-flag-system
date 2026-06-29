import Organization from "../models/OrganizationModel.js";


//create Organization
export const createOrganization = async(req, res)=>{
    const orgs = await Organization.create({
        name: req.body.name
    });
    res.status(201).json(orgs);
};

//get Organization
export const getOrganization = async(req,res)=>{
    const orgs = await Organization.find();
    res.json(orgs);
}