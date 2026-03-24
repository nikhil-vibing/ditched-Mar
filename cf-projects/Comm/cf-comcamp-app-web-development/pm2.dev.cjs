module.exports = {
      apps: [
            {
                  name: "cf-comcamp-dev",
                  script: "serve -s client -l 6006",
                  env: {
                        NODE_ENV: "production",
                  },
            },
      ],
};
