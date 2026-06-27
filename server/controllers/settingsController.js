import SiteSettings from "../models/SiteSettings.js";

export const getSettings = async (req, res) => {
  let settings = await SiteSettings.findOne();

  if (!settings) {
    settings = await SiteSettings.create({
      adminEmail: process.env.ADMIN_EMAIL,
    });
  }

  res.json(settings);
};

export const updateSettings = async (req, res) => {
  let settings = await SiteSettings.findOne();

  if (!settings) {
    settings = await SiteSettings.create(req.body);
  } else {
    settings = await SiteSettings.findByIdAndUpdate(settings._id, req.body, {
      new: true,
      runValidators: true,
    });
  }

  res.json(settings);
};
