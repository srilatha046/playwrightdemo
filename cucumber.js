module.exports = {
  default: {
    require: ['features/step_definitions/registrationsteps.js'],
    paths: ['features/*.feature'],
    publishQuiet: true,
    defaultTimeout: 30000,
  },
};
