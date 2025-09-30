const { Queue } = require('bullmq');
const connection = {
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
};

const renderQueue = new Queue('renderQueue', { connection });

const enqueueRenderJob = async (jobData) => {
  await renderQueue.add('render', jobData);
};

const processRenderJobs = () => {
  renderQueue.process(async (job) => {
    // Logic to process the rendering job
    console.log(`Processing job ${job.id} with data:`, job.data);
    // Add your rendering logic here
  });
};

module.exports = {
  enqueueRenderJob,
  processRenderJobs,
};