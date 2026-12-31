// Figma "이사 앱 데모"의 아이콘 컴포넌트를 그대로 옮긴 값이다. 색은 글자색(currentColor)을 따른다.
const ICONS = {
  house: (
    <>
      <path
        d="M4 10.4998L12 3.7998L20 10.4998V19.9998H14.8V14.4998H9.2V19.9998H4V10.4998Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  "house-fill": (
    <>
      <path
        d="M4 10.4998L12 3.7998L20 10.4998V19.9998H14.8V14.4998H9.2V19.9998H4V10.4998Z"
        fill="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  quote: (
    <>
      <path
        d="M12.5 4H4V20H20V11.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M10.5 13.5L11 10.3L18.3 3L21 5.7L13.7 13L10.5 13.5Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  "quote-fill": (
    <>
      <path
        d="M4.2 3.5H13.5L8.7 8.3L8 16L15.7 15.3L20.5 10.5V19.8C20.5 19.9857 20.4263 20.1637 20.295 20.295C20.1637 20.4263 19.9857 20.5 19.8 20.5H4.2C4.01435 20.5 3.8363 20.4263 3.70503 20.295C3.57375 20.1637 3.5 19.9857 3.5 19.8V4.2C3.5 4.01435 3.57375 3.8363 3.70503 3.70503C3.8363 3.57375 4.01435 3.5 4.2 3.5Z"
        fill="currentColor"
      />
      <path
        d="M18.3 2.2998L21.7 5.6998L14.4 12.9998L10.5 13.4998L11 9.5998L18.3 2.2998Z"
        fill="currentColor"
      />
    </>
  ),
  chat: (
    <>
      <path
        d="M11.9999 3.00001C10.628 2.99824 9.27392 3.31011 8.04104 3.91178C6.80817 4.51345 5.72915 5.389 4.88645 6.47152C4.04376 7.55405 3.45968 8.81489 3.17886 10.1577C2.89804 11.5005 2.92791 12.8897 3.26618 14.2192C3.60446 15.5487 4.24218 16.7833 5.13063 17.8286C6.01908 18.8739 7.13472 19.7023 8.39232 20.2504C9.64992 20.7985 11.0162 21.0519 12.3867 20.9912C13.7572 20.9304 15.0957 20.5572 16.2999 19.9L20.4999 20.8L19.5999 16.6C20.4067 15.2435 20.8427 13.6987 20.864 12.1206C20.8853 10.5424 20.4913 8.98638 19.7213 7.6086C18.9514 6.23083 17.8327 5.07975 16.4774 4.27086C15.1222 3.46196 13.578 3.02369 11.9999 3.00001Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8 12H8.01M12 12H12.01M16 12H16.01"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  bell: (
    <>
      <path
        d="M5.2 17.2002V11.0002C5.2 9.19672 5.91643 7.46712 7.19167 6.19187C8.46692 4.91662 10.1965 4.2002 12 4.2002C13.8035 4.2002 15.5331 4.91662 16.8083 6.19187C18.0836 7.46712 18.8 9.19672 18.8 11.0002V17.2002L20.5 19.2002H3.5L5.2 17.2002Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M9 19.3999C9 20.1956 9.31607 20.9586 9.87868 21.5212C10.4413 22.0838 11.2044 22.3999 12 22.3999C12.7956 22.3999 13.5587 22.0838 14.1213 21.5212C14.6839 20.9586 15 20.1956 15 19.3999"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  user: (
    <>
      <path
        d="M16.0999 7.6C16.0999 9.86437 14.2643 11.7 11.9999 11.7C9.73553 11.7 7.8999 9.86437 7.8999 7.6C7.8999 5.33563 9.73553 3.5 11.9999 3.5C14.2643 3.5 16.0999 5.33563 16.0999 7.6Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M3.5 19.9999C3.9 16.5999 7.5 14.3999 12 14.3999C16.5 14.3999 20.1 16.5999 20.5 19.9999H3.5Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  search: (
    <>
      <path
        d="M18.3002 11.0002C18.3002 15.0319 15.0319 18.3002 11.0002 18.3002C6.96852 18.3002 3.7002 15.0319 3.7002 11.0002C3.7002 6.96852 6.96852 3.7002 11.0002 3.7002C15.0319 3.7002 18.3002 6.96852 18.3002 11.0002Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M16.5 16.5L20.5 20.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  back: (
    <>
      <path
        d="M15 18L9 12L15 6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  next: (
    <>
      <path
        d="M9 18L15 12L9 6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  down: (
    <>
      <path
        d="M6 9L12 15L18 9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  check: (
    <>
      <path
        d="M20 6L9 17L4 12"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  close: (
    <>
      <path
        d="M18 6L6 18"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M6 6L18 18"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  plus: (
    <>
      <path
        d="M5 12H19"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 5V19"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  minus: (
    <>
      <path
        d="M5.5 12H18.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  camera: (
    <>
      <path
        d="M13.997 4C14.3578 3.99999 14.7119 4.09759 15.0217 4.28244C15.3316 4.46729 15.5856 4.73251 15.757 5.05L16.243 5.95C16.4144 6.26749 16.6684 6.53271 16.9783 6.71756C17.2881 6.90241 17.6422 7.00001 18.003 7H20C20.5304 7 21.0391 7.21071 21.4142 7.58579C21.7893 7.96086 22 8.46957 22 9V18C22 18.5304 21.7893 19.0391 21.4142 19.4142C21.0391 19.7893 20.5304 20 20 20H4C3.46957 20 2.96086 19.7893 2.58579 19.4142C2.21071 19.0391 2 18.5304 2 18V9C2 8.46957 2.21071 7.96086 2.58579 7.58579C2.96086 7.21071 3.46957 7 4 7H5.997C6.35742 7.00002 6.71115 6.90264 7.02078 6.71817C7.33041 6.53369 7.58444 6.26897 7.756 5.952L8.245 5.048C8.41656 4.73103 8.67059 4.46631 8.98022 4.28183C9.28985 4.09736 9.64358 3.99998 10.004 4H13.997Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M15 13C15 14.6569 13.6569 16 12 16C10.3431 16 9 14.6569 9 13C9 11.3431 10.3431 10 12 10C13.6569 10 15 11.3431 15 13Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  image: (
    <>
      <path
        d="M5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5C3 3.89543 3.89543 3 5 3Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M11 9C11 10.1046 10.1046 11 9 11C7.89543 11 7 10.1046 7 9C7 7.89543 7.89543 7 9 7C10.1046 7 11 7.89543 11 9Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M21 15.0002L17.914 11.9142C17.5389 11.5392 17.0303 11.3286 16.5 11.3286C15.9697 11.3286 15.4611 11.5392 15.086 11.9142L6 21.0002"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  truck: (
    <>
      <path
        d="M14 18V6C14 5.46957 13.7893 4.96086 13.4142 4.58579C13.0391 4.21071 12.5304 4 12 4H4C3.46957 4 2.96086 4.21071 2.58579 4.58579C2.21071 4.96086 2 5.46957 2 6V17C2 17.2652 2.10536 17.5196 2.29289 17.7071C2.48043 17.8946 2.73478 18 3 18H5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M15 18H9"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M19 18H21C21.2652 18 21.5196 17.8946 21.7071 17.7071C21.8946 17.5196 22 17.2652 22 17V13.35C21.9996 13.1231 21.922 12.903 21.78 12.726L18.3 8.376C18.2065 8.25888 18.0878 8.16428 17.9528 8.0992C17.8178 8.03412 17.6699 8.00021 17.52 8H14"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M19 18C19 19.1046 18.1046 20 17 20C15.8954 20 15 19.1046 15 18C15 16.8954 15.8954 16 17 16C18.1046 16 19 16.8954 19 18Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M9 18C9 19.1046 8.10457 20 7 20C5.89543 20 5 19.1046 5 18C5 16.8954 5.89543 16 7 16C8.10457 16 9 16.8954 9 18Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  send: (
    <>
      <path
        d="M10.0301 15.7599C9.88039 15.3463 9.64154 14.9706 9.33048 14.6595C9.01942 14.3485 8.64375 14.1096 8.2301 13.9599L2.5201 11.8799C2.35506 11.789 2.21905 11.6534 2.12774 11.4886C2.03643 11.3238 1.99353 11.1366 2.00398 10.9485C2.01443 10.7604 2.07781 10.579 2.18681 10.4254C2.29582 10.2717 2.44601 10.1519 2.6201 10.0799L19.6201 3.07991C19.8018 3.00717 20.0009 2.98936 20.1927 3.0287C20.3844 3.06803 20.5604 3.16278 20.6988 3.30119C20.8372 3.43961 20.932 3.6156 20.9713 3.80735C21.0106 3.9991 20.9928 4.19819 20.9201 4.37991L13.9201 21.3799C13.8425 21.5649 13.7109 21.7223 13.5427 21.8316C13.3744 21.9409 13.1771 21.9971 12.9765 21.9928C12.7759 21.9884 12.5812 21.9239 12.4178 21.8074C12.2543 21.691 12.1297 21.5281 12.0601 21.3399L10.0301 15.7599Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M20.7003 3.2998L9.34033 14.6598"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  headset: (
    <>
      <path
        d="M3 11H6C6.53043 11 7.03914 11.2107 7.41421 11.5858C7.78929 11.9609 8 12.4696 8 13V16C8 16.5304 7.78929 17.0391 7.41421 17.4142C7.03914 17.7893 6.53043 18 6 18H5C4.46957 18 3.96086 17.7893 3.58579 17.4142C3.21071 17.0391 3 16.5304 3 16V11ZM3 11C3 9.8181 3.23279 8.64778 3.68508 7.55585C4.13738 6.46392 4.80031 5.47177 5.63604 4.63604C6.47177 3.80031 7.46392 3.13738 8.55585 2.68508C9.64778 2.23279 10.8181 2 12 2C13.1819 2 14.3522 2.23279 15.4442 2.68508C16.5361 3.13738 17.5282 3.80031 18.364 4.63604C19.1997 5.47177 19.8626 6.46392 20.3149 7.55585C20.7672 8.64778 21 9.8181 21 11M21 11V16C21 16.5304 20.7893 17.0391 20.4142 17.4142C20.0391 17.7893 19.5304 18 19 18H18C17.4696 18 16.9609 17.7893 16.5858 17.4142C16.2107 17.0391 16 16.5304 16 16V13C16 12.4696 16.2107 11.9609 16.5858 11.5858C16.9609 11.2107 17.4696 11 18 11H21Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M21 16V18C21 19.0609 20.5786 20.0783 19.8284 20.8284C19.0783 21.5786 18.0609 22 17 22H12"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  monitor: (
    <>
      <path
        d="M4.5 4H19.5C20.6046 4 21.5 4.89543 21.5 6V15C21.5 16.1046 20.6046 17 19.5 17H4.5C3.39543 17 2.5 16.1046 2.5 15V6C2.5 4.89543 3.39543 4 4.5 4Z"
        strokeWidth="1.6"
        stroke="currentColor"
      />
      <path
        d="M12 17V20.5M8 20.5H16"
        strokeWidth="1.6"
        strokeLinecap="round"
        stroke="currentColor"
      />
    </>
  ),
  box: (
    <>
      <path
        d="M11 21.7299C11.304 21.9054 11.6489 21.9979 12 21.9979C12.3511 21.9979 12.696 21.9054 13 21.7299L20 17.7299C20.3037 17.5545 20.556 17.3024 20.7315 16.9987C20.9071 16.6951 20.9996 16.3506 21 15.9999V7.9999C20.9996 7.64918 20.9071 7.30471 20.7315 7.00106C20.556 6.69742 20.3037 6.44526 20 6.2699L13 2.2699C12.696 2.09437 12.3511 2.00195 12 2.00195C11.6489 2.00195 11.304 2.09437 11 2.2699L4 6.2699C3.69626 6.44526 3.44398 6.69742 3.26846 7.00106C3.09294 7.30471 3.00036 7.64918 3 7.9999V15.9999C3.00036 16.3506 3.09294 16.6951 3.26846 16.9987C3.44398 17.3024 3.69626 17.5545 4 17.7299L11 21.7299Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 22V12"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M3.29004 7L12 12L20.71 7"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M7.5 4.27002L16.5 9.42002"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  bed: (
    <>
      <path
        d="M2 20V12C2 11.4696 2.21071 10.9609 2.58579 10.5858C2.96086 10.2107 3.46957 10 4 10H20C20.5304 10 21.0391 10.2107 21.4142 10.5858C21.7893 10.9609 22 11.4696 22 12V20"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M4 10V6C4 5.46957 4.21071 4.96086 4.58579 4.58579C4.96086 4.21071 5.46957 4 6 4H18C18.5304 4 19.0391 4.21071 19.4142 4.58579C19.7893 4.96086 20 5.46957 20 6V10"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 4V10"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M2 18H22"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  laptop: (
    <>
      <path
        d="M17.9998 5C18.5302 5 19.0389 5.21071 19.414 5.58579C19.7891 5.96086 19.9998 6.46957 19.9998 7V15.526C19.9996 15.8374 20.0722 16.1446 20.2118 16.423L21.2798 18.55C21.3569 18.703 21.3934 18.8732 21.3858 19.0444C21.3782 19.2155 21.3267 19.3818 21.2364 19.5274C21.1461 19.6729 21.0198 19.7928 20.8698 19.8756C20.7198 19.9584 20.5511 20.0012 20.3798 20H3.61978C3.44847 20.0012 3.27972 19.9584 3.12972 19.8756C2.97972 19.7928 2.8535 19.6729 2.76315 19.5274C2.67281 19.3818 2.62137 19.2155 2.61378 19.0444C2.60618 18.8732 2.64268 18.703 2.71978 18.55L3.78778 16.423C3.92732 16.1446 3.99991 15.8374 3.99978 15.526V7C3.99978 6.46957 4.21049 5.96086 4.58556 5.58579C4.96064 5.21071 5.46934 5 5.99978 5H17.9998Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M20.0538 15.9868H3.9458"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  shirt: (
    <>
      <path
        d="M20.3798 3.46L15.9998 2C15.9998 3.06087 15.5784 4.07828 14.8282 4.82843C14.0781 5.57857 13.0607 6 11.9998 6C10.9389 6 9.92151 5.57857 9.17137 4.82843C8.42122 4.07828 7.9998 3.06087 7.9998 2L3.6198 3.46C3.16718 3.61079 2.78337 3.91842 2.53765 4.32734C2.29193 4.73627 2.20047 5.21956 2.2798 5.69L2.8598 9.16C2.89787 9.39491 3.01848 9.60855 3.19994 9.76251C3.3814 9.91648 3.61182 10.0007 3.8498 10H5.9998V20C5.9998 21.1 6.8998 22 7.9998 22H15.9998C16.5302 22 17.0389 21.7893 17.414 21.4142C17.7891 21.0391 17.9998 20.5304 17.9998 20V10H20.1498C20.3878 10.0007 20.6182 9.91648 20.7997 9.76251C20.9811 9.60855 21.1017 9.39491 21.1398 9.16L21.7198 5.69C21.7991 5.21956 21.7077 4.73627 21.4619 4.32734C21.2162 3.91842 20.8324 3.61079 20.3798 3.46Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  book: (
    <>
      <path
        d="M12 5V21"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M20.001 19C20.5313 18.9997 21.0397 18.7889 21.4146 18.4139C21.7894 18.0388 22 17.5303 22 17V5C22 4.46974 21.7894 3.96118 21.4146 3.58614C21.0397 3.2111 20.5313 3.00027 20.001 3L16 3.002C15.2239 3.00177 14.4585 3.18218 13.7642 3.52897C13.07 3.87575 12.4659 4.37939 12 5C11.5343 4.37902 10.9303 3.875 10.2361 3.52786C9.54179 3.18073 8.77623 3 8 3H4C3.46957 3 2.96086 3.21071 2.58579 3.58579C2.21071 3.96086 2 4.46957 2 5V17C2 17.5303 2.21058 18.0388 2.58543 18.4139C2.96029 18.7889 3.46874 18.9997 3.999 19H8C8.77623 19 9.54179 19.1807 10.2361 19.5279C10.9303 19.875 11.5343 20.379 12 21C12.4657 20.379 13.0697 19.875 13.7639 19.5279C14.4582 19.1807 15.2238 19 16 19H20.001Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  pot: (
    <>
      <path
        d="M2 12H22"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M20 12V20C20 20.5304 19.7893 21.0391 19.4142 21.4142C19.0391 21.7893 18.5304 22 18 22H6C5.46957 22 4.96086 21.7893 4.58579 21.4142C4.21071 21.0391 4 20.5304 4 20V12"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M4 8L20 4"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8.85976 6.78004L8.40976 4.97004C8.34528 4.71527 8.33165 4.4503 8.36964 4.19026C8.40763 3.93022 8.49649 3.68022 8.63116 3.45454C8.76582 3.22887 8.94364 3.03194 9.15445 2.87503C9.36526 2.71811 9.60493 2.60428 9.85976 2.54004L11.7998 2.06004C12.0552 1.99573 12.3208 1.98251 12.5814 2.02114C12.842 2.05977 13.0923 2.14949 13.3181 2.28515C13.5439 2.42081 13.7407 2.59974 13.8971 2.81166C14.0536 3.02358 14.1666 3.26431 14.2298 3.52004L14.6798 5.32004"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  sparkles: (
    <>
      <path
        d="M11.017 2.81395C11.0598 2.58456 11.1815 2.37737 11.3611 2.22827C11.5406 2.07917 11.7666 1.99756 12 1.99756C12.2333 1.99756 12.4593 2.07917 12.6389 2.22827C12.8184 2.37737 12.9401 2.58456 12.983 2.81395L14.034 8.37195C14.1086 8.7671 14.3006 9.13057 14.585 9.41492C14.8693 9.69928 15.2328 9.89131 15.628 9.96595L21.186 11.017C21.4153 11.0598 21.6225 11.1815 21.7716 11.3611C21.9207 11.5406 22.0023 11.7666 22.0023 12C22.0023 12.2333 21.9207 12.4593 21.7716 12.6389C21.6225 12.8184 21.4153 12.9401 21.186 12.983L15.628 14.034C15.2328 14.1086 14.8693 14.3006 14.585 14.585C14.3006 14.8693 14.1086 15.2328 14.034 15.628L12.983 21.186C12.9401 21.4153 12.8184 21.6225 12.6389 21.7716C12.4593 21.9207 12.2333 22.0023 12 22.0023C11.7666 22.0023 11.5406 21.9207 11.3611 21.7716C11.1815 21.6225 11.0598 21.4153 11.017 21.186L9.96595 15.628C9.89131 15.2328 9.69928 14.8693 9.41492 14.585C9.13057 14.3006 8.7671 14.1086 8.37195 14.034L2.81395 12.983C2.58456 12.9401 2.37737 12.8184 2.22827 12.6389C2.07917 12.4593 1.99756 12.2333 1.99756 12C1.99756 11.7666 2.07917 11.5406 2.22827 11.3611C2.37737 11.1815 2.58456 11.0598 2.81395 11.017L8.37195 9.96595C8.7671 9.89131 9.13057 9.69928 9.41492 9.41492C9.69928 9.13057 9.89131 8.7671 9.96595 8.37195L11.017 2.81395Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  refresh: (
    <>
      <path
        d="M3 12C3 9.61305 3.94821 7.32387 5.63604 5.63604C7.32387 3.94821 9.61305 3 12 3C14.516 3.00947 16.931 3.99122 18.74 5.74L21 8"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M21 3V8H16"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M21 12C21 14.3869 20.0518 16.6761 18.364 18.364C16.6761 20.0518 14.3869 21 12 21C9.48395 20.9905 7.06897 20.0088 5.26 18.26L3 16"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8 16H3V21"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  star: (
    <>
      <path
        d="M12.0001 2.6001L14.9001 8.5001L21.4001 9.4001L16.7001 14.0001L17.8001 20.5001L12.0001 17.4001L6.2001 20.5001L7.3001 14.0001L2.6001 9.4001L9.1001 8.5001L12.0001 2.6001Z"
        fill="currentColor"
      />
    </>
  ),
  heart: (
    <>
      <path
        d="M2 9.50004C2.00002 8.38724 2.33759 7.30062 2.96813 6.3837C3.59867 5.46678 4.49252 4.7627 5.53161 4.36444C6.5707 3.96618 7.70616 3.89248 8.78801 4.15308C9.86987 4.41368 10.8472 4.99632 11.591 5.82404C11.6434 5.88005 11.7067 5.92471 11.7771 5.95524C11.8474 5.98577 11.9233 6.00152 12 6.00152C12.0767 6.00152 12.1526 5.98577 12.2229 5.95524C12.2933 5.92471 12.3566 5.88005 12.409 5.82404C13.1504 4.99094 14.128 4.40341 15.2116 4.13964C16.2952 3.87588 17.4335 3.94839 18.4749 4.34752C19.5163 4.74666 20.4114 5.45349 21.0411 6.37394C21.6708 7.29439 22.0053 8.3848 22 9.50004C22 11.79 20.5 13.5 19 15L13.508 20.313C13.3217 20.527 13.0919 20.699 12.834 20.8173C12.5762 20.9357 12.296 20.9979 12.0123 20.9997C11.7285 21.0015 11.4476 20.9429 11.1883 20.8278C10.9289 20.7127 10.697 20.5437 10.508 20.332L5 15C3.5 13.5 2 11.8 2 9.50004Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  calendar: (
    <>
      <path
        d="M8 2V6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M16 2V6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M5 4H19C20.1046 4 21 4.89543 21 6V20C21 21.1046 20.1046 22 19 22H5C3.89543 22 3 21.1046 3 20V6C3 4.89543 3.89543 4 5 4Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M3 10H21"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  pin: (
    <>
      <path
        d="M20 10C20 14.993 14.461 20.193 12.601 21.799C12.4277 21.9293 12.2168 21.9998 12 21.9998C11.7832 21.9998 11.5723 21.9293 11.399 21.799C9.539 20.193 4 14.993 4 10C4 7.87827 4.84285 5.84344 6.34315 4.34315C7.84344 2.84285 9.87827 2 12 2C14.1217 2 16.1566 2.84285 17.6569 4.34315C19.1571 5.84344 20 7.87827 20 10Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  card: (
    <>
      <path
        d="M4 5H20C21.1046 5 22 5.89543 22 7V17C22 18.1046 21.1046 19 20 19H4C2.89543 19 2 18.1046 2 17V7C2 5.89543 2.89543 5 4 5Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M2 10H22"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  shield: (
    <>
      <path
        d="M20 13C20 18 16.5 20.5 12.34 21.95C12.1222 22.0238 11.8855 22.0202 11.67 21.94C7.5 20.5 4 18 4 13V5.99996C4 5.73474 4.10536 5.48039 4.29289 5.29285C4.48043 5.10532 4.73478 4.99996 5 4.99996C7 4.99996 9.5 3.79996 11.24 2.27996C11.4519 2.09896 11.7214 1.99951 12 1.99951C12.2786 1.99951 12.5481 2.09896 12.76 2.27996C14.51 3.80996 17 4.99996 19 4.99996C19.2652 4.99996 19.5196 5.10532 19.7071 5.29285C19.8946 5.48039 20 5.73474 20 5.99996V13Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M9 12L11 14L15 10"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  share: (
    <>
      <path
        d="M12 15V3.5M7.5 7.5L12 3L16.5 7.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M4.5 12.5V19C4.5 19.3978 4.65804 19.7794 4.93934 20.0607C5.22064 20.342 5.60218 20.5 6 20.5H18C18.3978 20.5 18.7794 20.342 19.0607 20.0607C19.342 19.7794 19.5 19.3978 19.5 19V12.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  receipt: (
    <>
      <path
        d="M5 3.5H19V20.5L16.7 19L14.3 20.5L12 19L9.7 20.5L7.3 19L5 20.5V3.5Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8.5 8.5H15.5M8.5 12.5H15.5"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  badge: (
    <>
      <path
        d="M12 2.7998L14.5 4.5998L17.6 4.6998L18.6 7.5998L21 9.4998L20.1 12.3998L21 15.2998L18.6 17.1998L17.6 20.0998L14.5 20.1998L12 21.9998L9.5 20.1998L6.4 20.0998L5.4 17.1998L3 15.2998L3.9 12.3998L3 9.4998L5.4 7.5998L6.4 4.6998L9.5 4.5998L12 2.7998Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M8.7002 12.5002L11.0002 14.8002L15.4002 10.2002"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  note: (
    <>
      <path
        d="M6 3.5H14.5L19 8V20.5H6V3.5Z"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M14 3.5V8.5H19M9 12.5H16M9 16H14"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
  info: (
    <>
      <path
        d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 11.2998V16.2998"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
      <path
        d="M12 7.8999H12.01"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="currentColor"
      />
    </>
  ),
};

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

// 시안처럼 아이콘 크기가 달라도 선 굵기는 그대로 둔다.
export function Icon({ name, size = 24, className = "" }: IconProps) {
  return (
    <svg
      aria-hidden
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 **:[vector-effect:non-scaling-stroke] ${className}`}
    >
      {ICONS[name]}
    </svg>
  );
}
