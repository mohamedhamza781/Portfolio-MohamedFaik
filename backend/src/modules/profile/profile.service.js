const Profile = require('./profile.model');
const { clean } = require('../../shared/utils/crud');

const get = () => Profile.findOne({ order: [['createdAt', 'ASC']] });

const upsert = async (body) => {
  const existing = await get();
  return existing ? existing.update(clean(body)) : Profile.create(clean(body));
};

const setResume = async ({ resumeUrl, resumePublicId }) => {
  const profile = await get();
  if (profile) {
    const previousPublicId = profile.resumePublicId;
    await profile.update({ resumeUrl, resumePublicId });
    return { profile, previousPublicId };
  }
  return { profile: await Profile.create({ resumeUrl, resumePublicId }), previousPublicId: null };
};

module.exports = { get, upsert, setResume };
