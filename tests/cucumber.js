module.exports = {
  default: {
    require: ['Cucumberfeature/step_definitions/*.js'],
    paths: ['Cucumberfeature/*.feature'],
    publishQuiet: true,
    defaultTimeout: 30000,
  },
};
