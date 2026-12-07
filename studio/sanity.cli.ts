import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'iqvmrid9',
    dataset: 'production',
  },
  // Studio is embedded on the main site at https://ptcapakistan.pk/studio/,
  // so its JS/CSS must be served from /studio/static/ (not /static/).
  project: { basePath: '/studio' },
  studioHost: 'ptca-blog',
})
