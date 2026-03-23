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
import { FONTS_URL } from '@ConstantsModule'

export const DmSansFont = {
  fontFamily: 'DmSans',
  fontStyle: 'normal',
  fontWeight: 400,
  fontDisplay: 'swap',
  src: `
    local('DmSans'), local('DmSans Regular'), local('DmSans-Regular'),
    url(${FONTS_URL}/DMSans/DMSans-Regular.woff2) format('woff2'),
    url(${FONTS_URL}/DMSans/DMSans-Regular.ttf) format('truetype'),
  `,
}

export const DmSansBoldFont = {
  fontFamily: 'DmSans',
  fontStyle: 'normal',
  fontWeight: 700,
  fontDisplay: 'swap',
  src: `
    local('DmSans Bold'), local('DmSans-Bold'),
    url(${FONTS_URL}/DMSans/DMSans-Bold.woff2) format('woff2'),
    url(${FONTS_URL}/DMSans/DMSans-Bold.ttf) format('truetype'),
  `,
}

// Font aziendale Montserrat Regular
export const MontserratFont = {
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: 400,
  fontDisplay: 'swap',
  src: `
    local('Montserrat'), local('Montserrat Regular'), local('Montserrat-Regular'),
    url(${FONTS_URL}/Montserrat/montserrat-regular.eot?#iefix) format('embedded-opentype'),
    url(${FONTS_URL}/Montserrat/montserrat-regular.woff2) format('woff2'),
    url(${FONTS_URL}/Montserrat/montserrat-regular.woff) format('woff'),
    url(${FONTS_URL}/Montserrat/montserrat-regular.ttf) format('truetype'),
    url(${FONTS_URL}/Montserrat/montserrat-regular.svg#MontserratRegular) format('svg');
  `,
}

// Font aziendale Montserrat Bold
export const MontserratBoldFont = {
  fontFamily: 'Montserrat',
  fontStyle: 'normal',
  fontWeight: 700,
  fontDisplay: 'swap',
  src: `
    local('Montserrat Bold'), local('Montserrat-Bold'),
    url(${FONTS_URL}/Montserrat/montserrat-bold.eot?#iefix) format('embedded-opentype'),
    url(${FONTS_URL}/Montserrat/montserrat-bold.woff2) format('woff2'),
    url(${FONTS_URL}/Montserrat/montserrat-bold.woff) format('woff'),
    url(${FONTS_URL}/Montserrat/montserrat-bold.ttf) format('truetype'),
    url(${FONTS_URL}/Montserrat/montserrat-bold.svg#MontserratBold) format('svg');
  `,
}

// Font Ubuntu (mantenuto per compatibilità se necessario)
export const UbuntuFont = {
  fontFamily: 'Ubuntu',
  fontStyle: 'normal',
  fontWeight: 400,
  src: `
    local('Ubuntu'), local('Ubuntu Regular'), local('Ubuntu-Regular'),
    url(${FONTS_URL}/Ubuntu/ubuntu.eot?#iefix) format('embedded-opentype'),
    url(${FONTS_URL}/Ubuntu/ubuntu.woff2) format('woff2'),
    url(${FONTS_URL}/Ubuntu/ubuntu.woff) format('woff'),
    url(${FONTS_URL}/Ubuntu/ubuntu.ttf) format('truetype'),
    url(${FONTS_URL}/Ubuntu/ubuntu.svg#Ubuntu) format('svg');
  `,
}
