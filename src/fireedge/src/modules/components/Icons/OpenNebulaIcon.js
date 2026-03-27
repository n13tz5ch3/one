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
import { memo, useEffect, useState } from 'react'
import { number, string, bool, oneOfType } from 'prop-types'
import { LogoAPI } from '@FeaturesModule'
import sunnyCloudLogoFull from 'client/assets/images/logo.png'
import sunnyCloudLogoIcon from 'client/assets/favicon/sunnycloud/favicon-32x32.png'

const OpenNebulaLogo = memo(
  ({
    width,
    height,
    spinner,
    withText,
    viewBox = withText ? '600 400 750 300' : '600 400 250 270',
    disabledBetaText,
    customColor,
    ...props
  }) => {
    const [displaySkeleton, setDisplaySkeleton] = useState(true)

    const [
      fetchCustomLogo,
      {
        data: encodedLogoData = {},
        isSuccess,
        isError,
        isUninitialized,
        isFetching,
      },
    ] = LogoAPI.useLazyGetEncodedLogoQuery()

    useEffect(() => {
      fetchCustomLogo()
    }, [])

    useEffect(() => {
      if (!isUninitialized && isFetching) {
        setDisplaySkeleton(true)
      }
      if (!isUninitialized && isSuccess) {
        setDisplaySkeleton(false)
      }
      if (!isUninitialized && isError) {
        setDisplaySkeleton(false)
      }
      if (isUninitialized) {
        setDisplaySkeleton(true)
      }
    }, [isUninitialized, isFetching, isSuccess])

    const renderLogo = (displayLoader) => {
      if (displayLoader) {
        return null
      } else {
        if (encodedLogoData?.b64) {
          return (
            <img
              src={encodedLogoData.b64}
              alt="Custom Logo"
              style={{
                width,
                height,
                objectFit: 'contain',
                display: 'block',
                margin: '0 auto 0.5px',
                backgroundColor: 'transparent',
              }}
              {...props}
            />
          )
        } else {
          const logoSrc = withText ? sunnyCloudLogoFull : sunnyCloudLogoIcon
          const logoAlt = withText ? 'SunnyCloud by Next G Cloud' : 'SunnyCloud'
          return (
            <img
              src={logoSrc}
              alt={logoAlt}
              style={{
                width,
                height,
                objectFit: 'contain',
                display: 'block',
                margin: '0 auto',
                backgroundColor: 'transparent',
              }}
              {...props}
            />
          )
        }
      }
    }

    return renderLogo(displaySkeleton)
  }
)

OpenNebulaLogo.propTypes = {
  width: oneOfType([number, string]).isRequired,
  height: oneOfType([number, string]).isRequired,
  viewBox: string,
  spinner: bool,
  withText: bool,
  disabledBetaText: bool,
  customColor: string,
}

OpenNebulaLogo.defaultProps = {
  width: 360,
  height: 360,
  spinner: false,
  withText: false,
  disabledBetaText: false,
}

OpenNebulaLogo.displayName = 'OpenNebulaLogo'

export default OpenNebulaLogo
