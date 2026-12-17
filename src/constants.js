// The chart.js configuration defaults for the status dashboard.
export const charts = {
  usage: {
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          type: "time",
          time: {
            minUnit: "hour",
          },
        },
        y: {
          beginAtZero: true,
          precision: 0,
        },
      },
    },
  },
};

// All of the JSON contents services that populate the page are stored here.
export const urls = {
  cloud: {
    anaconda: {
      api: "https://sqvvxmkr4r26.statuspage.io/api/v2/status.json",
      link: "https://anaconda.statuspage.io/",
      title: "Anaconda",
    },
    // appveyor: {
    //   api: "https://status.appveyor.com/api/v2/status.json",
    //   link: "https://status.appveyor.com/",
    //   title: "AppVeyor",
    // },
    azure: {
      api: "https://conda-forge.herokuapp.com/status-monitor/azure",
      link: "https://status.dev.azure.com/",
      title: "Azure DevOps",
    },
    blacksmith: {
      api: "https://status.blacksmith.sh/v2/components.json",
      link: "https://status.blacksmith.sh",
      title: "Blacksmith.sh",
    },
    depot: {
      api: "https://status.depot.dev/proxy/status.depot.dev",
      link: "https://status.depot.dev",
      title: "Depot.dev",
    },
    // circle: {
    //   api: "https://status.circleci.com/api/v2/status.json",
    //   link: "https://status.circleci.com",
    //   title: "Circle CI",
    // },
    docker: {
      api: "https://conda-forge.herokuapp.com/status-monitor/docker",
      link: "https://dockerstatus.com",
      title: "Docker",
    },
    github: {
      api: "https://www.githubstatus.com/api/v2/status.json",
      link: "https://www.githubstatus.com/",
      title: "GitHub",
    },
    namespace: {
      api: "https://namespace-status.com/proxy/namespace-status.com",
      link: "https://namespace-status.com/",
      title: "Namespace.so",
    },
    prefix_dev: {
      api: "https://status.prefix.dev/api/getMonitorDetails/status.conda-forge.org?m=798888560",
      link: "https://status.prefix.dev",
      title: "conda-forge mirror on prefix.dev",
    },
    quay: {
      api: "https://status.redhat.com/api/v2/status.json",
      link: "https://status.redhat.com/",
      title: "Quay.io",
    },
    // travis: {
    //   api: "https://www.traviscistatus.com/api/v2/status.json",
    //   link: "https://www.traviscistatus.com/",
    //   title: "Travis CI",
    // },
  },
  azure: {
    pipelines:
      "https://conda-forge.herokuapp.com/status-monitor/report/azure-pipelines",
    status: "https://conda-forge.herokuapp.com/status-monitor/azure",
  },
  github: {
    actions:
      "https://conda-forge.herokuapp.com/status-monitor/report/github-actions",
  },
  stats:
    "https://raw.githubusercontent.com/conda-forge/by-the-numbers/main/data/live_counts.json",
  migrations: {
    details:
      "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/migration_json/<NAME>.json",
    graph:
      "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/migration_svg/<NAME>.svg?sanitize=true",
    status: {
      closed:
        "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/closed_status.json",
      longterm:
        "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/longterm_status.json",
      paused:
        "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/paused_status.json",
      regular:
        "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/regular_status.json",
    },
  },
  repos: {
    badges: [
      {
        name: "conda-forge documentation",
        link: "https://github.com/conda-forge/conda-forge.github.io",
        badge:
          "https://github.com/conda-forge/conda-forge.github.io/actions/workflows/deploy.yml/badge.svg",
        badgeLink:
          "https://github.com/conda-forge/conda-forge.github.io/actions/workflows/deploy.yml",
      },
      {
        name: "conda-forge-bot",
        link: "https://github.com/conda-forge/conda-forge-bot",
        badge:
          "https://github.com/conda-forge/conda-forge-bot/actions/workflows/bot-bot.yml/badge.svg",
        badgeLink: "https://github.com/conda-forge/conda-forge-bot/actions",
      },
      {
        name: "feedstock creation",
        link: "https://github.com/conda-forge/staged-recipes",
        badge:
          "https://github.com/conda-forge/admin-requests/actions/workflows/create_feedstocks.yml/badge.svg",
        badgeLink:
          "https://github.com/conda-forge/admin-requests/actions/workflows/create_feedstocks.yml",
      },
      {
        name: "admin migrations",
        link: "https://github.com/conda-forge/admin-migrations",
        badge:
          "https://github.com/conda-forge/admin-migrations/actions/workflows/migrate.yml/badge.svg",
        badgeLink:
          "https://github.com/conda-forge/admin-migrations/actions/workflows/migrate.yml",
      },
    ],
    cdn: {
      api: "https://conda.anaconda.org/conda-forge/last-updated.json",
      link: "https://conda.anaconda.org/conda-forge/rss.xml",
    },
    services: {
      api: "https://conda-forge.herokuapp.com/alive",
      link: "https://github.com/conda-forge/conda-forge-webservices",
    },
  },
  travis: {
    usage: "https://conda-forge.herokuapp.com/status-monitor/report/travis-ci",
  },
  versions: {
    api: "https://raw.githubusercontent.com/conda-forge/conda-forge-bot-data/main/status/version_status.v2.json",
    pr: "https://github.com/conda-forge/<NAME>-feedstock/tree/main/recipe",
  },
  schemas: {
    "conda-forge.yml":
      "https://raw.githubusercontent.com/conda-forge/conda-smithy/main/conda_smithy/data/conda-forge.json",
  },
  linter: {
    messages:
      "https://raw.githubusercontent.com/conda-forge/conda-smithy/main/conda_smithy/data/linter-messages.json",
  },
};
