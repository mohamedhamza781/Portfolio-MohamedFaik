const { Certificate } = require('../models');
const { makeCrud } = require('../utils/crud');

const crud = makeCrud(Certificate, {
  notFound: 'الشهادة غير موجودة',
  order: [['issueDate', 'DESC'], ['createdAt', 'DESC']],
});

module.exports = { getCertificates: crud.list, createCertificate: crud.create, updateCertificate: crud.update, deleteCertificate: crud.remove };
