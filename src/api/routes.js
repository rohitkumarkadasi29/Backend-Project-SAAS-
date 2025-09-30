const express = require('express');
const adsController = require('../controllers/adsController');

const router = express.Router();

router.post('/ads', adsController.createAd);
router.post('/assets/upload', adsController.uploadAsset);
router.post('/jobs/render', adsController.enqueueRender);
router.get('/jobs/:jobId/status', adsController.checkJobStatus);

module.exports = router;
