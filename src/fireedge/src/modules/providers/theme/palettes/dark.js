/* ------------------------------------------------------------------------- *
 * Copyright 2002-2025, OpenNebula Project, OpenNebula Systems               *
 *                                                                           *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may   *
 * not use this file except in compliance with the License. You may obtain   *
 * a copy of the License at                                                  *
 *                                                                           *
 * http://www.apache.org/licenses/LICENSE-2.0                                *
 *                                                                           *
 * Unless required by applicable law or agreed to in writing, software       *
 * distributed under the License is distributed on an "AS IS" BASIS,         *
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.  *
 * See the License for the specific language governing permissions and       *
 * limitations under the License.                                            *
 * ------------------------------------------------------------------------- */
import { colors as sunstoneColors } from '@modules/providers/theme/colors'
import { alpha, colors as materialColors } from '@mui/material'

// Fallback colors per garantire compatibilità
const primaryColor = sunstoneColors.orange?.[600] || '#ef4b34'
const secondaryColor = sunstoneColors.purple?.[600] || '#49479c'

export const darkPalette = {
  mode: 'dark',

  // Primary color for app and MUI library
  primary: {
    main: primaryColor,
    light: sunstoneColors.orange?.[500] || '#f5664e',
    dark: sunstoneColors.orange?.[700] || '#d33f2a',
    contrastText: '#FFFFFF',
  },

  // Secondary color for MUI library
  secondary: {
    main: secondaryColor,
    light: sunstoneColors.purple?.[300] || '#b9b7e1',
    dark: sunstoneColors.purple?.[700] || '#3d3b83',
    contrastText: '#fff',
  },

  logo: {
    color: sunstoneColors.white || '#ffffff',
    spinnerColor: primaryColor,
    textColorOpen: sunstoneColors.white || '#ffffff',
    textColorNebula: sunstoneColors.white || '#ffffff',
    textColorBeta: primaryColor,
  },

  // Main container of the app
  mainContainer: {
    backgroundColor: sunstoneColors.black || '#000000', // Black aziendale
  },

  // Buttons used in the app
  buttons: {
    main: {
      filled: {
        normal: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.orange?.[300] || '#f9a395',
          color: sunstoneColors.white || '#ffffff',
          borderColor: sunstoneColors.orange?.[300] || '#f9a395',
        },
        focus: {
          backgroundColor: sunstoneColors.orange?.[300] || '#f9a395',
          color: sunstoneColors.white || '#ffffff',
          borderColor: sunstoneColors.orange?.[300] || '#f9a395',
        },
        active: {
          backgroundColor: sunstoneColors.orange?.[300] || '#f9a395',
          color: sunstoneColors.white || '#ffffff',
          borderColor: sunstoneColors.orange?.[300] || '#f9a395',
        },
        disabled: {
          backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
          color: sunstoneColors.grey?.[500] || '#8f9392',
          borderColor: sunstoneColors.darkGrey?.[400] || '#383945',
        },
      },
      outlined: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        hover: {
          backgroundColor: 'transparent',
          color: sunstoneColors.orange?.[100] || '#fde0dc',
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: 'transparent',
          color: sunstoneColors.orange?.[100] || '#fde0dc',
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: 'transparent',
          color: sunstoneColors.orange?.[100] || '#fde0dc',
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey?.[100] || '#7a7c83',
          borderColor: sunstoneColors.darkGrey?.[100] || '#7a7c83',
        },
      },
    },
    secondary: {
      filled: {
        normal: {
          backgroundColor: secondaryColor,
          color: sunstoneColors.white || '#ffffff',
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.purple?.[500] || '#8b87cd',
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
          color: sunstoneColors.grey?.[500] || '#8f9392',
          borderColor: sunstoneColors.darkGrey?.[400] || '#383945',
        },
      },
      outlined: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey?.[200] || '#ededed',
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey?.[100] || '#7a7c83',
          borderColor: sunstoneColors.darkGrey?.[100] || '#7a7c83',
        },
      },
      outlinedIcon: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey?.[200] || '#ededed',
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(primaryColor, 0.12),
          color: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey?.[100] || '#7a7c83',
          borderColor: sunstoneColors.darkGrey?.[100] || '#7a7c83',
        },
      },
      noborder: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey?.[200] || '#ededed',
        },
        hover: {
          backgroundColor: 'transparent',
          color: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey?.[100] || '#7a7c83',
        },
      },
    },
    danger: {
      outlined: {
        normal: {
          backgroundColor: 'transparent',
          color: primaryColor, // Orange aziendale per coerenza
          borderColor: primaryColor,
        },
        hover: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white || '#ffffff',
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          textColor: sunstoneColors.grey?.[100] || '#f5f5f5',
          borderColor: sunstoneColors.grey?.[100] || '#f5f5f5',
        },
      },
    },
  },

  // Colors of Enhanced table component
  tables: {
    cards: {
      normal: {
        backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
        hover: {
          backgroundColor: sunstoneColors.darkGrey?.[300] || '#4e505a',
        },
      },
      pressed: {
        backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
        borderColor: primaryColor,
        hover: {
          backgroundColor: sunstoneColors.darkGrey?.[300] || '#4e505a',
          borderColor: primaryColor,
        },
      },
    },
    refreshIcon: {
      backgroundColor: 'transparent',
      color: primaryColor,
      borderColor: primaryColor,
    },
  },

  // Info tabs of resources
  tabs: {
    header: {
      borderColor: primaryColor,
      insideBorderColor: sunstoneColors.darkGrey?.[400] || '#383945',
      indicatorColor: primaryColor,
      backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
      color: sunstoneColors.grey?.[400] || '#c7c9c8',
      hover: {
        backgroundColor: sunstoneColors.darkGrey?.[300] || '#4e505a',
        color: sunstoneColors.grey?.[400] || '#c7c9c8',
      },
      selected: {
        backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
        color: sunstoneColors.grey?.[200] || '#ededed',
      },
    },
    content: {
      borderColor: primaryColor,
      backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
    },
  },

  // Search bar of the tables
  searchBar: {
    normal: {
      backgroundColor: sunstoneColors.darkGrey?.[300] || '#4e505a',
      color: sunstoneColors.grey?.[300] || '#e9e9e9',
      borderColor: sunstoneColors.darkGrey?.[300] || '#4e505a',
    },
    hover: {
      backgroundColor: sunstoneColors.darkGrey?.[200] || '#64656e',
      color: sunstoneColors.grey?.[300] || '#e9e9e9',
      borderColor: primaryColor,
    },
    focus: {
      backgroundColor: alpha(primaryColor, 0.12),
      color: primaryColor,
      borderColor: primaryColor,
    },
    icon: {
      color: sunstoneColors.grey?.[300] || '#e9e9e9',
    },
  },

  // Sidebar menu colors
  sidebar: {
    backgroundColorSelectedLink: sunstoneColors.darkGrey?.[200] || '#64656e',
    backgroundColorSelectedCollapse:
      sunstoneColors.darkGrey?.[200] || '#64656e',
    backgroundColorHover: sunstoneColors.darkGrey?.[300] || '#4e505a',
    colorTextParent: sunstoneColors.grey?.[200] || '#ededed',
    colorTextChildSelected: primaryColor,
  },

  // Scrollbar color
  scrollbar: {
    color: sunstoneColors.grey?.[400] || '#c7c9c8',
  },

  // Login colors
  login: {
    backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
  },

  // Switch between card and list component
  switchViewTable: {
    button: {
      normal: {
        backgroundColor: 'transparent',
        borderColor: sunstoneColors.grey?.[200] || '#ededed',
        color: sunstoneColors.grey?.[100] || '#f5f5f5',
      },
      hover: {
        backgroundColor: sunstoneColors.darkGrey?.[400] || '#383945',
      },
      selected: {
        backgroundColor: alpha(primaryColor, 0.4),
      },
    },
    icon: {
      color: sunstoneColors.grey?.[100] || '#f5f5f5',
    },
  },

  // Breadcrumb colors
  breadCrumb: {
    title: {
      color: sunstoneColors.grey?.[100] || '#f5f5f5',
    },
    navigate: {
      color: primaryColor,
    },
    navigateDeactive: {
      color: sunstoneColors.grey[400],
      hover: {
        color: sunstoneColors.blue[500],
      },
    },
  },

  accentColor: {
    main: sunstoneColors.pink?.[600] || '#9b1f5e', // Pink gradient aziendale
  },
  common: {
    black: sunstoneColors.black || '#000000',
    white: sunstoneColors.white || '#ffffff',
  },
  background: {
    paper: '#2a2d3d',
    default: sunstoneColors.black || '#000000', // Black aziendale
  },

  // Topbar colors con gradient aziendale
  topbar: {
    backgroundColor: `linear-gradient(135deg, ${
      sunstoneColors.purple?.[600] || '#49479c'
    } 0%, ${sunstoneColors.pink?.[600] || '#9b1f5e'} 100%)`,
    color: sunstoneColors.white || '#ffffff',
    borderBottomColor: sunstoneColors.darkGrey?.[100] || '#7a7c83',
    titleColor: sunstoneColors.orange?.[600] || '#ef4b34', // Arancione aziendale, visibile su sfondo scuro
  },

  // Footer colors
  footer: {
    backgroundColor: primaryColor, // Orange aziendale
    color: sunstoneColors.white || '#ffffff',
  },

  // Graphs colors
  graphs: {
    legend: '#B2B9BE',
    vm: {
      cpu: {
        real: '#0098C3',
        forecast: '#D65108',
        forecastFar: '#B2B9BE',
      },
      memory: {
        real: '#0098C3',
        forecast: '#D65108',
        forecastFar: '#B2B9BE',
      },
      diskReadBytes: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
      diskReadIOPS: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
      diskWriteBytes: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
      diskWriteIOPS: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
      netDownloadSpeed: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
      netUploadSpeed: {
        real: '#0098C3',
        forecast: '#D782BA',
        forecastFar: '#D65108',
      },
    },
    host: {
      cpu: {
        free: {
          real: sunstoneColors.pink?.[600] || '#9b1f5e', // Pink gradient aziendale
          forecast: '#A892E1',
          forecastFar: '#FF7D2E',
        },
        used: {
          real: '#FF5779',
          forecast: '#A20021',
          forecastFar: '#500010',
        },
      },
      memory: {
        free: {
          real: '#67FFA7',
          forecast: '#23CE6B',
          forecastFar: '#00461E',
        },
        used: {
          real: '#FF5779',
          forecast: '#A20021',
          forecastFar: '#500010',
        },
      },
    },
    cloud: {
      cpu: {
        real: primaryColor,
      },
      memory: {
        real: primaryColor,
      },
      networks: {
        netDownloadSpeed: primaryColor,
        netUploadSpeed: secondaryColor,
      },
      disks: {
        diskReadIOPS: primaryColor,
        diskWriteIOPS: secondaryColor,
      },
      hostCpu: {
        real: primaryColor,
      },
      hostMemory: {
        real: primaryColor,
      },
    },
    axis: {
      color: sunstoneColors.white || '#ffffff',
    },
  },

  // Log viewer
  logsViewer: {
    backgroundColor: '#40435C',
    colorDate: '#C4CDD5',
    colorLog: '#F5F7F9',
    highlight: '#ffee58',
    debug: {
      color: '#80B2FF',
    },
    info: {
      color: '#1B4079',
    },
    warn: {
      color: '#FF6E1F',
    },
    error: {
      color: '#FF5779',
    },
  },

  // Events viewer
  eventsViewer: {
    colorLog: '#C4CDD5',
    colorDate: '#C4CDD5',
    colorTime: '#C4CDD5',
    highlight: '#ffee58',
  },

  // Cluster
  cluster: {
    createCluster: {
      title: '#F5F7F9',
      subtitle: '#C4CDD5',
      cardBorder: '#40435C',
      cardSelected: primaryColor,
      icon: '#58D2FF',
      link: sunstoneColors.blue[400],
    },
  },

  // Progress bar
  progressBar: {
    completed: {
      color: '#58D2FF',
      auxColor: '#58FFFF',
    },
    pending: {
      color: '#34384C',
    },
  },

  sunstoneColors: sunstoneColors,

  error: {
    100: '#e98e7f',
    200: '#ee6d58',
    300: '#e95f48',
    400: '#e34e3b',
    500: '#dd452c',
    600: '#ef4b34', // Orange aziendale
    700: '#d33f2a',
    800: '#c61414',
    light: '#ee6d58',
    main: '#ef4b34', // Orange aziendale come main
    dark: '#d33f2a',
    contrastText: '#FFFFFF',
  },
  warning: {
    100: '#fff4db',
    200: '#ffedc2',
    300: '#ffe4a3',
    400: '#ffc980',
    500: '#fcc419',
    600: '#fab005',
    700: '#f1a204',
    800: '#db9a00',
    light: '#ffe4a3',
    main: '#f1a204',
    dark: '#f1a204',
    contrastText: '#FFFFFF',
  },
  info: {
    light: sunstoneColors.purple[300],
    main: sunstoneColors.purple[600], // Purple gradient aziendale
    dark: sunstoneColors.purple[700],
    contrastText: '#FFFFFF',
  },
  success: {
    100: '#bce1bd',
    200: '#a6d7a8',
    300: '#8fcd92',
    400: '#79c37c',
    500: '#62b966',
    600: '#4caf50',
    700: '#419b46',
    800: '#388e3c',
    light: '#3adb76',
    main: '#4caf50',
    dark: '#388e3c',
    contrastText: '#FFFFFF',
  },
  debug: {
    light: materialColors.grey[300],
    main: materialColors.grey[600],
    dark: materialColors.grey[700],
    contrastText: '#FFFFFF',
  },
}
