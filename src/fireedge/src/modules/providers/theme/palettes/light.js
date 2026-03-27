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
import { alpha, colors, colors as materialColors } from '@mui/material'
import { darkPalette as currentPalette } from './dark'

// Fallback colors per garantire compatibilità
const primaryColor = sunstoneColors.orange?.[600] || '#ef4b34'
const secondaryColor = sunstoneColors.purple?.[600] || '#49479c'

export const lightPalette = {
  mode: 'light',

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
    light: sunstoneColors.purple?.[500] || '#8b87cd',
    dark: sunstoneColors.purple?.[700] || '#3d3b83',
    contrastText: '#fff',
  },

  logo: {
    color: primaryColor,
    spinnerColor: sunstoneColors.white || '#ffffff',
    textColorOpen: primaryColor,
    textColorNebula: primaryColor,
    textColorBeta: sunstoneColors.white || '#ffffff',
  },

  // Main container of the app
  mainContainer: {
    backgroundColor: sunstoneColors.grey?.[100] || '#f5f5f5',
  },

  // Buttons used in the app
  buttons: {
    main: {
      filled: {
        normal: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.orange[700],
          color: sunstoneColors.white,
          borderColor: sunstoneColors.orange[700],
        },
        focus: {
          backgroundColor: sunstoneColors.orange[700],
          color: sunstoneColors.white,
          borderColor: sunstoneColors.orange[700],
        },
        active: {
          backgroundColor: sunstoneColors.orange[700],
          color: sunstoneColors.white,
          borderColor: sunstoneColors.orange[700],
        },
        disabled: {
          backgroundColor: sunstoneColors.grey[300],
          color: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[300],
        },
      },
      outlined: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey[400],
          borderColor: primaryColor,
        },
        hover: {
          backgroundColor: alpha(sunstoneColors.orange[700], 0.12),
          color: sunstoneColors.darkGrey[500],
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: sunstoneColors.orange[700],
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: sunstoneColors.orange[700],
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[500],
        },
      },
    },
    secondary: {
      filled: {
        normal: {
          backgroundColor: secondaryColor,
          color: sunstoneColors.white,
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.purple[700],
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(primaryColor, 0.1),
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(primaryColor, 0.1),
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: sunstoneColors.grey[300],
          color: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[300],
        },
      },
      outlined: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey[400],
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.grey[200],
          color: sunstoneColors.darkGrey[500],
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(sunstoneColors.orange[700], 0.12),
          color: sunstoneColors.darkGrey[400],
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(sunstoneColors.orange[700], 0.12),
          color: sunstoneColors.darkGrey[400],
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[500],
        },
      },
      outlinedIcon: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey[400],
          borderColor: secondaryColor,
        },
        hover: {
          backgroundColor: sunstoneColors.grey[200],
          color: sunstoneColors.darkGrey[500],
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: alpha(sunstoneColors.orange[700], 0.12),
          color: sunstoneColors.darkGrey[400],
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: alpha(sunstoneColors.orange[700], 0.12),
          color: sunstoneColors.darkGrey[400],
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[500],
        },
      },
      noborder: {
        normal: {
          backgroundColor: 'transparent',
          color: sunstoneColors.darkGrey[500],
        },
        hover: {
          backgroundColor: 'transparent',
          color: primaryColor,
        },
        disabled: {
          backgroundColor: 'transparent',
          color: sunstoneColors.grey[400],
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
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        active: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        focus: {
          backgroundColor: primaryColor,
          color: sunstoneColors.white,
          borderColor: primaryColor,
        },
        disabled: {
          backgroundColor: sunstoneColors.grey[300],
          textColor: sunstoneColors.grey[500],
          borderColor: sunstoneColors.grey[300],
        },
      },
    },
  },

  // Colors of Enhanced table component
  tables: {
    cards: {
      normal: {
        backgroundColor: sunstoneColors.white,
        hover: {
          backgroundColor: sunstoneColors.grey[200],
        },
      },
      pressed: {
        backgroundColor: sunstoneColors.white,
        borderColor: primaryColor,
        hover: {
          backgroundColor: sunstoneColors.grey[200],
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
      insideBorderColor: sunstoneColors.grey[400],
      indicatorColor: primaryColor,
      backgroundColor: sunstoneColors.white,
      color: sunstoneColors.grey[600],
      hover: {
        backgroundColor: sunstoneColors.grey[200],
        color: sunstoneColors.grey[600],
      },
      selected: {
        backgroundColor: sunstoneColors.white,
        color: sunstoneColors.darkGrey[500],
      },
    },
    content: {
      borderColor: primaryColor,
      backgroundColor: sunstoneColors.white,
    },
  },

  // Search bar of the tables
  searchBar: {
    normal: {
      backgroundColor: sunstoneColors.grey[300],
      color: sunstoneColors.grey[500],
      borderColor: sunstoneColors.grey[300],
    },
    hover: {
      backgroundColor: sunstoneColors.grey[300],
      color: sunstoneColors.grey[500],
      borderColor: primaryColor,
    },
    focus: {
      backgroundColor: alpha(primaryColor, 0.1),
      color: primaryColor,
      borderColor: primaryColor,
    },
    icon: {
      color: sunstoneColors.grey[700],
    },
  },

  // Sidebar menu colors
  sidebar: {
    backgroundColorSelectedLink: sunstoneColors.grey[300],
    backgroundColorSelectedCollapse: sunstoneColors.grey[300],
    backgroundColorHover: sunstoneColors.grey[100],
    colorTextParent: sunstoneColors.grey[600],
    colorTextChildSelected: primaryColor,
  },

  // Scrollbar color
  scrollbar: {
    color: sunstoneColors.grey[400],
  },

  // Login colors
  login: {
    backgroundColor: sunstoneColors.white,
  },

  // Switch between card and list component
  switchViewTable: {
    button: {
      normal: {
        backgroundColor: 'transparent',
        borderColor: sunstoneColors.grey[600],
        color: sunstoneColors.grey[700],
      },
      hover: {
        backgroundColor: sunstoneColors.grey[200],
      },
      selected: {
        backgroundColor: alpha(primaryColor, 0.12),
      },
    },
    icon: {
      color: sunstoneColors.grey[700],
    },
  },

  // Breadcrumb colors
  breadCrumb: {
    title: {
      color: sunstoneColors.grey?.[700] || '#353735',
    },
    navigate: {
      color: primaryColor,
    },
    navigateDeactive: {
      color: sunstoneColors.grey[400],
      hover: {
        color: sunstoneColors.blue?.[500] || primaryColor,
      },
    },
  },

  accentColor: {
    main: sunstoneColors.pink?.[600] || '#9b1f5e', // Pink gradient aziendale
  },
  common: {
    common: {
      black: sunstoneColors.black,
      white: sunstoneColors.white,
    },
  },
  background: {
    paper: '#FFFFFF',
    default: '#F2F4F8',
  },

  // Topbar colors con gradient aziendale
  topbar: {
    backgroundColor: `linear-gradient(135deg, ${sunstoneColors.purple[600]} 0%, ${sunstoneColors.pink[600]} 100%)`,
    color: sunstoneColors.white,
    borderBottomColor: sunstoneColors.grey[400],
    titleColor: sunstoneColors.purple[600], // Brand blue-purple, visibile su sfondo arancione
  },

  // Footer colors
  footer: {
    backgroundColor: sunstoneColors.grey[300],
    color: sunstoneColors.grey[700],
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
      titles: {
        color: primaryColor,
      },
      bars: {
        used: primaryColor,
        total: sunstoneColors.grey[300],
      },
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
      color: sunstoneColors.black, // Black aziendale
    },
  },

  // Log viewer
  logsViewer: {
    backgroundColor: '#F5F7F9',
    colorDate: '#637381',
    colorLog: '#40435C',
    highlight: '#ffee58',
    debug: {
      color: '#637381',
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
    colorLog: '#637381',
    colorDate: '#637381',
    colorTime: '#637381',
    highlight: '#ffee58',
  },

  // Cluster
  cluster: {
    createCluster: {
      title: sunstoneColors.darkBlue?.[200] || primaryColor,
      subtitle:
        sunstoneColors.darkGrey?.[200] ||
        sunstoneColors.darkGrey?.[400] ||
        '#383945',
      cardBorder: sunstoneColors.grey[400],
      cardSelected: primaryColor,
      icon: '#58D2FF',
      link: sunstoneColors.blue?.[400] || primaryColor,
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
    contrastText: '#000000',
  },
  info: {
    light: sunstoneColors.purple?.[300] || '#b9b7e1', // Purple gradient aziendale
    main: sunstoneColors.purple?.[600] || '#49479c', // Purple gradient aziendale
    dark: sunstoneColors.purple?.[700] || '#3d3b83',
    contrastText: currentPalette.primary.contrastText,
  },
  success: {
    100: '#bce1bd',
    200: '#a6d7a8',
    300: '#8fcd92',
    400: '#79c37c',
    500: '#62b966',
    600: '#4caf50',
    700: '#419b46',
    light: '#b9b7e1',
    main: sunstoneColors.purple?.[600] || '#49479c', // Purple gradient aziendale
    dark: sunstoneColors.purple?.[700] || '#3d3b83',
    contrastText: '#FFFFFF',
  },
  debug: {
    light: materialColors.grey[300],
    main: materialColors.grey[600],
    dark: materialColors.grey[700],
    contrastText: '#FFFFFF',
  },
  accent: {
    light: sunstoneColors.pink?.[300] || '#dea2c9',
    main: sunstoneColors.pink?.[600] || '#9b1f5e', // Pink gradient aziendale
    dark: sunstoneColors.pink?.[700] || '#82184e',
    contrastText: colors.white,
  },
}

const getColorSwitch = (currentPalette, isDarkMode) => ({
  background: {
    switchTable: {
      main: {
        backgroundColor: isDarkMode
          ? alpha(sunstoneColors.orange?.[700] || '#d33f2a', 0.2) // Sostituito red con orange aziendale
          : sunstoneColors.orange?.[100] || '#fde0dc', // Sostituito red con orange aziendale
      },
    },
  },
})
