// SearchPage.jsx
import { useState } from "react"
import { Link } from "react-router-dom"

// ─── ICONS ───────────────────────────────────────────────────────
const MapPinIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" />
  </svg>
)
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
  </svg>
)
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
)
const FilterIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a56db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="10" y1="18" x2="14" y2="18" />
  </svg>
)

const WiFiIcon = () => (
  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 9.91667C6.59167 9.91667 6.24653 9.77569 5.96458 9.49375C5.68264 9.21181 5.54167 8.86667 5.54167 8.45833C5.54167 8.05 5.68264 7.70486 5.96458 7.42292C6.24653 7.14097 6.59167 7 7 7C7.40833 7 7.75347 7.14097 8.03542 7.42292C8.31736 7.70486 8.45833 8.05 8.45833 8.45833C8.45833 8.86667 8.31736 9.21181 8.03542 9.49375C7.75347 9.77569 7.40833 9.91667 7 9.91667ZM3.70417 6.62083L2.47917 5.36667C3.05278 4.79306 3.72604 4.33854 4.49896 4.00313C5.27187 3.66771 6.10556 3.5 7 3.5C7.89444 3.5 8.72812 3.67014 9.50104 4.01042C10.274 4.35069 10.9472 4.8125 11.5208 5.39583L10.2958 6.62083C9.86806 6.19306 9.37222 5.85764 8.80833 5.61458C8.24444 5.37153 7.64167 5.25 7 5.25C6.35833 5.25 5.75556 5.37153 5.19167 5.61458C4.62778 5.85764 4.13194 6.19306 3.70417 6.62083ZM1.225 4.14167L0 2.91667C0.894444 2.00278 1.93958 1.28819 3.13542 0.772917C4.33125 0.257639 5.61944 0 7 0C8.38056 0 9.66875 0.257639 10.8646 0.772917C12.0604 1.28819 13.1056 2.00278 14 2.91667L12.775 4.14167C12.0264 3.39306 11.1587 2.80729 10.1719 2.38438C9.18507 1.96146 8.12778 1.75 7 1.75C5.87222 1.75 4.81493 1.96146 3.82812 2.38438C2.84132 2.80729 1.97361 3.39306 1.225 4.14167Z" fill="#191C22" />
  </svg>
)

const PoolIcon = () => (
  <svg width="12" height="11" viewBox="0 0 12 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 10.5V9.33333C0.369444 9.33333 0.646528 9.23611 0.83125 9.04167C1.01597 8.84722 1.38056 8.75 1.925 8.75C2.46944 8.75 2.84375 8.84722 3.04792 9.04167C3.25208 9.23611 3.52917 9.33333 3.87917 9.33333C4.22917 9.33333 4.50625 9.23611 4.71042 9.04167C4.91458 8.84722 5.28889 8.75 5.83333 8.75C6.37778 8.75 6.75208 8.84722 6.95625 9.04167C7.16042 9.23611 7.4375 9.33333 7.7875 9.33333C8.1375 9.33333 8.41458 9.23611 8.61875 9.04167C8.82292 8.84722 9.19722 8.75 9.74167 8.75C10.2861 8.75 10.6507 8.84722 10.8354 9.04167C11.0201 9.23611 11.2972 9.33333 11.6667 9.33333V10.5C11.0931 10.5 10.7163 10.4028 10.5365 10.2083C10.3566 10.0139 10.0917 9.91667 9.74167 9.91667C9.39167 9.91667 9.11458 10.0139 8.91042 10.2083C8.70625 10.4028 8.33194 10.5 7.7875 10.5C7.24306 10.5 6.86875 10.4028 6.66458 10.2083C6.46042 10.0139 6.18333 9.91667 5.83333 9.91667C5.48333 9.91667 5.20625 10.0139 5.00208 10.2083C4.79792 10.4028 4.42361 10.5 3.87917 10.5C3.33472 10.5 2.96042 10.4028 2.75625 10.2083C2.55208 10.0139 2.275 9.91667 1.925 9.91667C1.575 9.91667 1.31007 10.0139 1.13021 10.2083C0.950347 10.4028 0.573611 10.5 0 10.5ZM0 7.875V6.70833C0.369444 6.70833 0.646528 6.61111 0.83125 6.41667C1.01597 6.22222 1.38056 6.125 1.925 6.125C2.46944 6.125 2.84618 6.22222 3.05521 6.41667C3.26424 6.61111 3.53889 6.70833 3.87917 6.70833C4.22917 6.70833 4.50625 6.61111 4.71042 6.41667C4.91458 6.22222 5.28889 6.125 5.83333 6.125C6.37778 6.125 6.75208 6.22222 6.95625 6.41667C7.16042 6.61111 7.4375 6.70833 7.7875 6.70833C8.1375 6.70833 8.41458 6.61111 8.61875 6.41667C8.82292 6.22222 9.19722 6.125 9.74167 6.125C10.2861 6.125 10.6507 6.22222 10.8354 6.41667C11.0201 6.61111 11.2972 6.70833 11.6667 6.70833V7.875C11.0931 7.875 10.7163 7.77778 10.5365 7.58333C10.3566 7.38889 10.0917 7.29167 9.74167 7.29167C9.39167 7.29167 9.12188 7.38889 8.93229 7.58333C8.74271 7.77778 8.36111 7.875 7.7875 7.875C7.23333 7.875 6.8566 7.77778 6.65729 7.58333C6.45799 7.38889 6.18333 7.29167 5.83333 7.29167C5.46389 7.29167 5.18924 7.38889 5.00938 7.58333C4.82951 7.77778 4.45278 7.875 3.87917 7.875C3.30556 7.875 2.92396 7.77778 2.73438 7.58333C2.54479 7.38889 2.275 7.29167 1.925 7.29167C1.575 7.29167 1.31007 7.38889 1.13021 7.58333C0.950347 7.77778 0.573611 7.875 0 7.875ZM2.85833 4.9L4.79792 2.96042L4.21458 2.37708C3.89375 2.05625 3.55347 1.82292 3.19375 1.67708C2.83403 1.53125 2.39167 1.45833 1.86667 1.45833V0C2.59583 0 3.19861 0.0802083 3.675 0.240625C4.15139 0.401042 4.61806 0.709722 5.075 1.16667L8.80833 4.9C8.64306 5.00694 8.48264 5.09201 8.32708 5.15521C8.17153 5.2184 7.99167 5.25 7.7875 5.25C7.4375 5.25 7.16042 5.15278 6.95625 4.95833C6.75208 4.76389 6.37778 4.66667 5.83333 4.66667C5.28889 4.66667 4.91458 4.76389 4.71042 4.95833C4.50625 5.15278 4.22917 5.25 3.87917 5.25C3.675 5.25 3.49514 5.2184 3.33958 5.15521C3.18403 5.09201 3.02361 5.00694 2.85833 4.9ZM8.575 0C8.98333 0 9.32847 0.143403 9.61042 0.430208C9.89236 0.717014 10.0333 1.05972 10.0333 1.45833C10.0333 1.86667 9.89236 2.21181 9.61042 2.49375C9.32847 2.77569 8.98333 2.91667 8.575 2.91667C8.16667 2.91667 7.82153 2.77569 7.53958 2.49375C7.25764 2.21181 7.11667 1.86667 7.11667 1.45833C7.11667 1.05972 7.25764 0.717014 7.53958 0.430208C7.82153 0.143403 8.16667 0 8.575 0Z" fill="#191C22" />
  </svg>
)

const SpoonIcon = () => (
  <svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1.75 11.6667V6.32917C1.25417 6.19306 0.838542 5.92083 0.503125 5.5125C0.167708 5.10417 0 4.62778 0 4.08333V0H1.16667V4.08333H1.75V0H2.91667V4.08333H3.5V0H4.66667V4.08333C4.66667 4.62778 4.49896 5.10417 4.16354 5.5125C3.82812 5.92083 3.4125 6.19306 2.91667 6.32917V11.6667H1.75ZM7.58333 11.6667V7H5.83333V2.91667C5.83333 2.10972 6.11771 1.42188 6.68646 0.853125C7.25521 0.284375 7.94306 0 8.75 0V11.6667H7.58333Z" fill="#191C22" />
  </svg>

)

const RomIcon = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.68333 10.5146L5.97917 6.81042L6.79583 5.99375L10.5 9.69792L9.68333 10.5146ZM1.72083 10.1062C1.1375 9.52292 0.704861 8.86667 0.422917 8.1375C0.140972 7.40833 0 6.66458 0 5.90625C0 5.14792 0.140972 4.40903 0.422917 3.68958C0.704861 2.97014 1.1375 2.31875 1.72083 1.73542C2.30417 1.15208 2.95799 0.717014 3.68229 0.430208C4.4066 0.143403 5.14792 0 5.90625 0C6.66458 0 7.4059 0.143403 8.13021 0.430208C8.85451 0.717014 9.50833 1.15208 10.0917 1.73542L1.72083 10.1062ZM1.8375 8.32708L2.625 7.53958C2.46944 7.33542 2.32118 7.12639 2.18021 6.9125C2.03924 6.69861 1.91042 6.48472 1.79375 6.27083C1.67708 6.05694 1.575 5.84306 1.4875 5.62917C1.4 5.41528 1.32222 5.20625 1.25417 5.00208C1.14722 5.57569 1.13993 6.14931 1.23229 6.72292C1.32465 7.29653 1.52639 7.83125 1.8375 8.32708ZM3.47083 6.72292L6.70833 3.45625C6.29028 3.13542 5.86979 2.87535 5.44688 2.67604C5.02396 2.47674 4.62778 2.34063 4.25833 2.26771C3.88889 2.19479 3.5559 2.18264 3.25938 2.23125C2.96285 2.27986 2.73194 2.38681 2.56667 2.55208C2.40139 2.72708 2.29444 2.96285 2.24583 3.25938C2.19722 3.5559 2.20937 3.89132 2.28229 4.26562C2.35521 4.63993 2.49132 5.03611 2.69062 5.45417C2.88993 5.87222 3.15 6.29514 3.47083 6.72292ZM7.525 2.63958L8.34167 1.85208C7.82639 1.54097 7.28194 1.33681 6.70833 1.23958C6.13472 1.14236 5.56111 1.15208 4.9875 1.26875C5.20139 1.33681 5.41528 1.41458 5.62917 1.50208C5.84306 1.58958 6.05694 1.68924 6.27083 1.80104C6.48472 1.91285 6.69618 2.03924 6.90521 2.18021C7.11424 2.32118 7.32083 2.47431 7.525 2.63958Z" fill="#191C22" />
  </svg>
)

const BimaiIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.83333 11.6667C5.12361 11.5792 4.41875 11.3872 3.71875 11.0906C3.01875 10.7941 2.3941 10.3688 1.84479 9.81458C1.29549 9.26042 0.850694 8.56042 0.510417 7.71458C0.170139 6.86875 0 5.85278 0 4.66667V4.08333H0.583333C1.07917 4.08333 1.58958 4.14653 2.11458 4.27292C2.63958 4.39931 3.13056 4.58889 3.5875 4.84167C3.70417 4.00556 3.9691 3.14757 4.38229 2.26771C4.79549 1.38785 5.27917 0.631944 5.83333 0C6.3875 0.631944 6.87118 1.38785 7.28438 2.26771C7.69757 3.14757 7.9625 4.00556 8.07917 4.84167C8.53611 4.58889 9.02708 4.39931 9.55208 4.27292C10.0771 4.14653 10.5875 4.08333 11.0833 4.08333H11.6667V4.66667C11.6667 5.85278 11.4965 6.86875 11.1562 7.71458C10.816 8.56042 10.3712 9.26042 9.82187 9.81458C9.27257 10.3688 8.65035 10.7941 7.95521 11.0906C7.26007 11.3872 6.55278 11.5792 5.83333 11.6667ZM5.80417 10.4708C5.69722 8.85695 5.2184 7.63681 4.36771 6.81042C3.51701 5.98403 2.45972 5.47361 1.19583 5.27917C1.30278 6.94167 1.79618 8.18125 2.67604 8.99792C3.5559 9.81458 4.59861 10.3056 5.80417 10.4708ZM5.83333 6.76667C5.97917 6.55278 6.1566 6.3316 6.36562 6.10313C6.57465 5.87465 6.77639 5.67778 6.97083 5.5125C6.95139 4.95833 6.84201 4.37986 6.64271 3.77708C6.4434 3.17431 6.17361 2.58611 5.83333 2.0125C5.49306 2.58611 5.22326 3.17431 5.02396 3.77708C4.82465 4.37986 4.71528 4.95833 4.69583 5.5125C4.89028 5.67778 5.09444 5.87465 5.30833 6.10313C5.52222 6.3316 5.69722 6.55278 5.83333 6.76667ZM6.97083 10.2083C7.33056 10.0917 7.70486 9.92153 8.09375 9.69792C8.48264 9.47431 8.84479 9.17049 9.18021 8.78646C9.51562 8.40243 9.80243 7.92361 10.0406 7.35C10.2788 6.77639 10.4222 6.08611 10.4708 5.27917C9.55694 5.41528 8.75486 5.7191 8.06458 6.19063C7.37431 6.66215 6.84444 7.2625 6.475 7.99167C6.59167 8.30278 6.69132 8.64305 6.77396 9.0125C6.8566 9.38194 6.92222 9.78056 6.97083 10.2083Z" fill="#191C22" />
  </svg>
)

const RodIcon = () => (
  <svg width="13" height="9" viewBox="0 0 13 9" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2.91667 8.16667C2.43056 8.16667 2.01736 7.99653 1.67708 7.65625C1.33681 7.31597 1.16667 6.90278 1.16667 6.41667H0V1.16667C0 0.845833 0.114236 0.571181 0.342708 0.342708C0.571181 0.114236 0.845833 0 1.16667 0H9.33333L12.8333 3.5V6.41667H11.6667C11.6667 6.90278 11.4965 7.31597 11.1562 7.65625C10.816 7.99653 10.4028 8.16667 9.91667 8.16667C9.43056 8.16667 9.01736 7.99653 8.67708 7.65625C8.33681 7.31597 8.16667 6.90278 8.16667 6.41667H4.66667C4.66667 6.90278 4.49653 7.31597 4.15625 7.65625C3.81597 7.99653 3.40278 8.16667 2.91667 8.16667ZM8.16667 2.91667H10.5L8.75 1.16667H8.16667V2.91667ZM4.66667 2.91667H7V1.16667H4.66667V2.91667ZM1.16667 2.91667H3.5V1.16667H1.16667V2.91667ZM2.91667 7.14583C3.12083 7.14583 3.2934 7.07535 3.43438 6.93437C3.57535 6.7934 3.64583 6.62083 3.64583 6.41667C3.64583 6.2125 3.57535 6.03993 3.43438 5.89896C3.2934 5.75799 3.12083 5.6875 2.91667 5.6875C2.7125 5.6875 2.53993 5.75799 2.39896 5.89896C2.25799 6.03993 2.1875 6.2125 2.1875 6.41667C2.1875 6.62083 2.25799 6.7934 2.39896 6.93437C2.53993 7.07535 2.7125 7.14583 2.91667 7.14583ZM9.91667 7.14583C10.1208 7.14583 10.2934 7.07535 10.4344 6.93437C10.5753 6.7934 10.6458 6.62083 10.6458 6.41667C10.6458 6.2125 10.5753 6.03993 10.4344 5.89896C10.2934 5.75799 10.1208 5.6875 9.91667 5.6875C9.7125 5.6875 9.53993 5.75799 9.39896 5.89896C9.25799 6.03993 9.1875 6.2125 9.1875 6.41667C9.1875 6.62083 9.25799 6.7934 9.39896 6.93437C9.53993 7.07535 9.7125 7.14583 9.91667 7.14583ZM1.16667 5.25H1.63333C1.79861 5.075 1.98819 4.93403 2.20208 4.82708C2.41597 4.72014 2.65417 4.66667 2.91667 4.66667C3.17917 4.66667 3.41736 4.72014 3.63125 4.82708C3.84514 4.93403 4.03472 5.075 4.2 5.25H8.63333C8.79861 5.075 8.98819 4.93403 9.20208 4.82708C9.41597 4.72014 9.65417 4.66667 9.91667 4.66667C10.1792 4.66667 10.4174 4.72014 10.6313 4.82708C10.8451 4.93403 11.0347 5.075 11.2 5.25H11.6667V4.08333H1.16667V5.25ZM11.6667 4.08333H11.2C11.0347 4.08333 10.8451 4.08333 10.6313 4.08333C10.4174 4.08333 10.1792 4.08333 9.91667 4.08333C9.65417 4.08333 9.41597 4.08333 9.20208 4.08333C8.98819 4.08333 8.79861 4.08333 8.63333 4.08333H4.2C4.03472 4.08333 3.84514 4.08333 3.63125 4.08333C3.41736 4.08333 3.17917 4.08333 2.91667 4.08333C2.65417 4.08333 2.41597 4.08333 2.20208 4.08333C1.98819 4.08333 1.79861 4.08333 1.63333 4.08333H1.16667H11.6667Z" fill="#191C22" />
  </svg>
)

const KramIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.59167 11.55L5.775 10.7333L7.84583 8.6625L2.8875 3.70417L0.816667 5.775L0 4.95833L0.816667 4.1125L0 3.29583L1.225 2.07083L0.408333 1.225L1.225 0.408333L2.07083 1.225L3.29583 0L4.1125 0.816667L4.95833 0L5.775 0.816667L3.70417 2.8875L8.6625 7.84583L10.7333 5.775L11.55 6.59167L10.7333 7.4375L11.55 8.25417L10.325 9.47917L11.1417 10.325L10.325 11.1417L9.47917 10.325L8.25417 11.55L7.4375 10.7333L6.59167 11.55Z" fill="#191C22" />
  </svg>
)



// ─── SEARCH BAR ──────────────────────────────────────────────────
const SearchBar = ({ destination, dates, travelers, setDestination, setDates, setTravelers }) => (
  <div className="bg-white border border-[#E2E8F0] rounded-[12px] shadow-[0px_1px_2px_0px_#0000000D] flex flex-col md:flex-row items-stretch md:items-center gap-0 overflow-hidden">
    {[
      { icon: <MapPinIcon />, label: "Destination", value: destination, set: setDestination },
      { icon: <CalendarIcon />, label: "Dates", value: dates, set: setDates },
      { icon: <UserIcon />, label: "Travelers", value: travelers, set: setTravelers },
    ].map(({ icon, label, value, set }, i) => (
      <button
        key={label}
        onClick={() => { const v = prompt(`Enter ${label}:`, value); if (v) set(v) }}
        className={`flex items-center gap-[12px] px-[20px] py-[16px] flex-1 text-left hover:bg-[#F8FAFC] transition-colors ${i < 2 ? "border-b md:border-b-0 md:border-r border-[#E2E8F0]" : ""}`}
      >
        <span className="text-[#005CBD]">{icon}</span>
        <span className="flex flex-col">
          <span className="text-[11px] font-[600] text-[#64748B] uppercase tracking-wide">{label}</span>
          <span className="text-[14px] font-[500] text-[#191C22]">{value}</span>
        </span>
      </button>
    ))}
    <div className="px-[12px] py-[12px]">
      <button className="bg-[#005CBD] text-white text-[14px] font-[600] px-[24px] py-[12px] rounded-[8px] w-full md:w-auto whitespace-nowrap hover:bg-[#004A9E] transition-colors">
        Update Search
      </button>
    </div>
  </div>
)

// ─── FILTER SIDEBAR ───────────────────────────────────────────────
const CheckboxItem = ({ label }) => (
  <label className="flex items-center gap-[8px] cursor-pointer group">
    <span className="w-[16px] h-[16px] border border-[#C2C6D5] rounded-[4px] flex-shrink-0 group-hover:border-[#005CBD]" />
    <span className="text-[14px] text-[#424753]">{label}</span>
  </label>
)
const StarItem = ({ stars }) => (
  <label className="flex items-center gap-[8px] cursor-pointer">
    <span className="w-[16px] h-[16px] border border-[#C2C6D5] rounded-[4px] flex-shrink-0" />
    <span className="flex">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`text-[14px] ${i < stars ? "text-[#FACC15]" : "text-[#D1D5DB]"}`}>★</span>
      ))}
    </span>
  </label>
)
const FilterSection = ({ title, children }) => (
  <div className="flex flex-col gap-[10px]">
    <h4 className="text-[13px] font-[700] text-[#191C22] uppercase tracking-wide">{title}</h4>
    {children}
  </div>
)
const FilterSidebar = () => (
  <aside className="w-full lg:w-[220px] lg:flex-shrink-0">
    <div className="bg-white border border-[#E2E8F0] rounded-[12px] p-[20px] flex flex-col gap-[24px] lg:sticky lg:top-[80px]">
      <div className="flex items-center gap-[8px]">
        <FilterIcon /><span className="text-[15px] font-[700] text-[#191C22]">Filters</span>
      </div>
      <FilterSection title="Price Range">
        <div className="flex justify-between text-[12px] text-[#64748B]"><span>$0</span><span>$1000+</span></div>
        <div className="w-full h-[4px] bg-[#E2E8F0] rounded-full"></div>
      </FilterSection>
      <FilterSection title="Property Type">
        {["Hotels", "Resorts", "Apartments", "Villas"].map(k => <CheckboxItem key={k} label={k} />)}
      </FilterSection>
      <FilterSection title="Star Rating">
        <StarItem stars={5} /><StarItem stars={4} />
      </FilterSection>
      <FilterSection title="Facilities">
        {["Free Wi-Fi", "Swimming Pool", "Fitness Center", "Spa", "Parking", "Pet Friendly"].map(k => <CheckboxItem key={k} label={k} />)}
      </FilterSection>
      <FilterSection title="Review Score">
        {["Superb 9+", "Very Good 8+", "Good 7+"].map(k => <CheckboxItem key={k} label={k} />)}
      </FilterSection>
      <FilterSection title="Neighborhood">
        {["Patong", "Karon", "Kata", "Kamala"].map(k => <CheckboxItem key={k} label={k} />)}
      </FilterSection>
      <FilterSection title="Bed Type">
        {["Single", "Double", "King"].map(k => <CheckboxItem key={k} label={k} />)}
      </FilterSection>
      <div className="bg-[#E8F0FB] rounded-[12px] overflow-hidden h-[120px] relative flex items-end justify-center pb-[12px]">
        <img src="image/SearchPage/OverlayOverlayBlur.png" className="opacity-60 object-cover w-full" />
      </div>
    </div>
  </aside>
)

// ─── FLASH DEAL CARD ──────────────────────────────────────────────
const FlashCard = ({ discount, name, stars, loc, oldPrice, newPrice, img }) => (
  <div className="flex gap-[12px] items-center">
    <div className="relative w-[140px] h-[90px] flex-shrink-0 rounded-[8px] overflow-hidden bg-[#CBD5E1]">
      {img && <Link to='/room_details'><img src={img} className="w-full h-full object-cover" alt={name} /></Link>}
      <span className="absolute top-[8px] left-[8px] bg-[#B61B4A] text-white text-[10px] font-[700] px-[6px] py-[2px] rounded-[4px]">{discount} OFF</span>
    </div>
    <div className="flex-1 flex items-center justify-between gap-[12px]">
      <div>
        <div className="flex items-center gap-[6px]">
          <span className="text-[15px] font-[600] text-[#191C22]">{name}</span>
          <span className="text-[#FACC15] text-[13px]">{"★".repeat(stars)}</span>
        </div>
        <p className="text-[13px] text-[#64748B] mt-[2px] flex gap-[4px] items-center">
          <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.66667 5.83333C4.9875 5.83333 5.26215 5.7191 5.49062 5.49062C5.7191 5.26215 5.83333 4.9875 5.83333 4.66667C5.83333 4.34583 5.7191 4.07118 5.49062 3.84271C5.26215 3.61424 4.9875 3.5 4.66667 3.5C4.34583 3.5 4.07118 3.61424 3.84271 3.84271C3.61424 4.07118 3.5 4.34583 3.5 4.66667C3.5 4.9875 3.61424 5.26215 3.84271 5.49062C4.07118 5.7191 4.34583 5.83333 4.66667 5.83333ZM4.66667 10.1208C5.85278 9.03194 6.73264 8.04271 7.30625 7.15312C7.87986 6.26354 8.16667 5.47361 8.16667 4.78333C8.16667 3.72361 7.82882 2.8559 7.15312 2.18021C6.47743 1.50451 5.64861 1.16667 4.66667 1.16667C3.68472 1.16667 2.8559 1.50451 2.18021 2.18021C1.50451 2.8559 1.16667 3.72361 1.16667 4.78333C1.16667 5.47361 1.45347 6.26354 2.02708 7.15312C2.60069 8.04271 3.48056 9.03194 4.66667 10.1208ZM4.66667 11.6667C3.10139 10.3347 1.93229 9.09757 1.15937 7.95521C0.386458 6.81285 0 5.75556 0 4.78333C0 3.325 0.469097 2.16319 1.40729 1.29792C2.34549 0.432639 3.43194 0 4.66667 0C5.90139 0 6.98785 0.432639 7.92604 1.29792C8.86424 2.16319 9.33333 3.325 9.33333 4.78333C9.33333 5.75556 8.94688 6.81285 8.17396 7.95521C7.40104 9.09757 6.23194 10.3347 4.66667 11.6667Z" fill="#424753" />
          </svg>

          {loc}</p>
      </div>
      <div className="flex flex-col items-end gap-[4px]">
        <span className="text-[12px] text-[#9CA3AF] line-through">{oldPrice}</span>
        <span className="text-[20px] font-[700] text-[#B61B4A]">{newPrice}<small className="text-[11px] font-[400] text-[#64748B]">/night</small></span>
        <Link to='/room_details' className="bg-[#B61B4A] text-white text-[12px] font-[600] px-[14px] py-[6px] rounded-[6px]">Claim</Link>
      </div>
    </div>
  </div>
)

// ─── HOTEL CARD ───────────────────────────────────────────────────
const HotelCard = ({ badge, name, stars, loc, amenities, oldPrice, price, note, score, scoreLabel, scoreCount, img }) => (
  <div className="bg-white border border-[#E2E8F0] rounded-[12px] overflow-hidden flex flex-col sm:flex-row shadow-[0px_1px_2px_0px_#0000000D] hover:shadow-md transition-shadow">
    <div className="relative w-full sm:w-[280px] h-[180px] sm:h-auto flex-shrink-0 bg-[#CBD5E1]">
      {img && <Link to='/room_details'><img src={img} className="w-full h-full object-cover" alt={name} /></Link>}
      {badge && <span className="absolute top-[10px] left-[10px] bg-white text-[#005CBD] text-[11px] font-[700] px-[10px] py-[4px] rounded-full border border-[#005CBD]">⭐ {badge}</span>}
    </div>
    <div className="flex-1 p-[20px] flex flex-col justify-between gap-[12px]">
      <div className="flex items-start justify-between gap-[12px]">
        <div>
          <div className="flex items-center gap-[6px] flex-wrap">
            <span className="text-[16px] font-[700] text-[#191C22]">{name}</span>
            <span className="text-[#FACC15]">{"★".repeat(stars)}</span>
          </div>
          <p className="text-[13px] text-[#64748B] mt-[4px] flex gap-[4px] items-center">
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.66667 5.83333C4.9875 5.83333 5.26215 5.7191 5.49062 5.49062C5.7191 5.26215 5.83333 4.9875 5.83333 4.66667C5.83333 4.34583 5.7191 4.07118 5.49062 3.84271C5.26215 3.61424 4.9875 3.5 4.66667 3.5C4.34583 3.5 4.07118 3.61424 3.84271 3.84271C3.61424 4.07118 3.5 4.34583 3.5 4.66667C3.5 4.9875 3.61424 5.26215 3.84271 5.49062C4.07118 5.7191 4.34583 5.83333 4.66667 5.83333ZM4.66667 10.1208C5.85278 9.03194 6.73264 8.04271 7.30625 7.15312C7.87986 6.26354 8.16667 5.47361 8.16667 4.78333C8.16667 3.72361 7.82882 2.8559 7.15312 2.18021C6.47743 1.50451 5.64861 1.16667 4.66667 1.16667C3.68472 1.16667 2.8559 1.50451 2.18021 2.18021C1.50451 2.8559 1.16667 3.72361 1.16667 4.78333C1.16667 5.47361 1.45347 6.26354 2.02708 7.15312C2.60069 8.04271 3.48056 9.03194 4.66667 10.1208ZM4.66667 11.6667C3.10139 10.3347 1.93229 9.09757 1.15937 7.95521C0.386458 6.81285 0 5.75556 0 4.78333C0 3.325 0.469097 2.16319 1.40729 1.29792C2.34549 0.432639 3.43194 0 4.66667 0C5.90139 0 6.98785 0.432639 7.92604 1.29792C8.86424 2.16319 9.33333 3.325 9.33333 4.78333C9.33333 5.75556 8.94688 6.81285 8.17396 7.95521C7.40104 9.09757 6.23194 10.3347 4.66667 11.6667Z" fill="#424753" />
            </svg>

            {loc}</p>
          {amenities && (
            <div className="flex flex-wrap gap-[6px] mt-[8px]">
              {amenities.map((a, i) => (
                <span key={i} className="flex items-center gap-[4px] text-[12px] text-[#424753] bg-[#F1F5F9] px-[8px] py-[3px] rounded-[4px]">
                  {a.icon} {a.label}
                </span>
              ))}
            </div>
          )}
        </div>
        {score && (
          <div className="flex flex-col items-end flex-shrink-0">
            <div className="bg-[#005CBD1A] px-[12px] py-[6px] rounded-[8px] text-right">
              <div className="flex gap-[4px] text-[#005CBD] text-[14px] font-[700]">
                <div>{score}</div>
                <span>{scoreLabel}</span>
              </div>
              <span className="text-[10px] font-[400] text-[#424753] text-right w-full">{scoreCount}</span>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-end justify-between gap-[12px]">
        <div>
          {note && <p className="text-[12px] text-[#424753] font-[400]">{note}</p>}
        </div>
        <div className="flex flex-col items-end">
          {oldPrice && <span className="text-[12px] text-[#9CA3AF] line-through">{oldPrice}</span>}
          <span className="text-[20px] font-[700] text-[#B61B4A]">{price}<small className="text-[12px] font-[400] text-[#64748B]"> /night</small></span>
          <Link to='/room_details' className="mt-[8px] bg-[#B61B4A] text-white text-[13px] font-[600] px-[20px] py-[8px] rounded-[8px] hover:bg-[#9E1540] transition-colors">Book Now</Link>
        </div>
      </div>
    </div>
  </div>
)



// ─── MAIN PAGE ────────────────────────────────────────────────────
export default function SearchPage() {
  const [destination, setDestination] = useState("Bali, Indonesia")
  const [dates, setDates] = useState("Oct 12 – Oct 19, 2024")
  const [travelers, setTravelers] = useState("2 Adults, 1 Room")

  const flashDeals = [
    { img: 'image/SearchPage/Uluwatu_luxury_villa.png', discount: "60%", name: "Mandala Sky Luxury Villas", stars: 5, loc: "Uluwatu, Bali • Cliff-top view", oldPrice: "$1,200", newPrice: "$480" },
    { img: 'image/SearchPage/Ubud_jungle_retreat.png', discount: "45%", name: "Emerald Jungle Retreat", stars: 4, loc: "Ubud, Bali • Private Sanctuary", oldPrice: "$450", newPrice: "$247" },
    { img: 'image/SearchPage/Seminyak_beach_club_resort.png', discount: "35%", name: "Seminyak Shores Club", stars: 4, loc: "Seminyak, Bali • Beachfront Bliss", oldPrice: "$680", newPrice: "$442" },
  ]

  // แก้ตรง amenities ใน hotels array
  const hotels = [
    {
      img: 'image/SearchPage/The_Azure_Serenity_Resort.png',
      badge: "Top Choice",
      name: "The Azure Serenity Resort",
      stars: 5,
      loc: "Ubud, Bali • 2.5km from center",
      amenities: [
        { icon: <WiFiIcon />, label: "Free Wi-Fi" },
        { icon: <PoolIcon />, label: "Pool" },
        { icon: <SpoonIcon />, label: "Breakfast" },
      ],
      oldPrice: "$320", price: "$284",
      note: "Only 2 rooms left at this price!",
      score: "8.9", scoreLabel: "Excellent", scoreCount: "1,240 reviews"
    },
    {
      img: 'image/SearchPage/Lumina_Beach_Villas.png',
      name: "Lumina Beach Villas",
      stars: 3,
      loc: "Seminyak, Bali • Beachfront",
      amenities: [
        { icon: <RomIcon />, label: "Private Beach" },
        { icon: <BimaiIcon />, label: "Spa" },
      ],
      price: "$415",
      note: "Free cancellation before Oct 10",
      score: "9.2", scoreLabel: "Exceptional", scoreCount: "856 reviews"
    },
    {
      img: 'image/SearchPage/The_Palms_Sanctuary.png',
      name: "The Palms Sanctuary",
      stars: 3,
      loc: "Nusa Dua, Bali • 0.8km from beach",
      amenities: [
        { icon: <RodIcon />, label: "Airport Shuttle" },
        { icon: <KramIcon />, label: "Gym" },
      ],
      price: "$189",
      note: "Breakfast + Dinner deal available",
      score: "8.4", scoreLabel: "Great", scoreCount: "2,102 reviews"
    },
  ]

  return (
    <div className="min-h-screen bg-[#F8FAFC]">

      <div className="max-w-[1280px] mx-auto px-[24px] pt-[80px]">

        {/* Search Bar */}
        <div className="py-[24px]">
          <SearchBar destination={destination} dates={dates} travelers={travelers}
            setDestination={setDestination} setDates={setDates} setTravelers={setTravelers} />
        </div>

        {/* Body */}
        <div className="flex flex-col lg:flex-row gap-[24px] items-start">
          <FilterSidebar />

          <main className="w-full flex-1 flex flex-col gap-[20px] min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-[700] text-[#191C22]">245 properties in Bali</h2>
              <div className="text-[14px] text-[#424753]">Sort by: <strong className="text-[#005CBD] cursor-pointer">Recommended ⌵</strong></div>
            </div>

            {/* Flash Deals */}
            <div className="bg-white border-2 border-[#005CBD] rounded-[12px] overflow-hidden">
              <div className="bg-[#FFF5F7] px-[20px] py-[12px] flex items-center justify-between border-b border-[#FECDD3]">
                <span className="text-[14px] font-[700] text-[#B61B4A] flex gap-[4px]">
                  <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 11C2 11.8667 2.175 12.6875 2.525 13.4625C2.875 14.2375 3.375 14.9167 4.025 15.5C4.00833 15.4167 4 15.3417 4 15.275C4 15.2083 4 15.1333 4 15.05C4 14.5167 4.1 14.0167 4.3 13.55C4.5 13.0833 4.79167 12.6583 5.175 12.275L8 9.5L10.825 12.275C11.2083 12.6583 11.5 13.0833 11.7 13.55C11.9 14.0167 12 14.5167 12 15.05C12 15.1333 12 15.2083 12 15.275C12 15.3417 11.9917 15.4167 11.975 15.5C12.625 14.9167 13.125 14.2375 13.475 13.4625C13.825 12.6875 14 11.8667 14 11C14 10.1667 13.8458 9.37917 13.5375 8.6375C13.2292 7.89583 12.7833 7.23333 12.2 6.65C11.8667 6.86667 11.5167 7.02917 11.15 7.1375C10.7833 7.24583 10.4083 7.3 10.025 7.3C8.99167 7.3 8.09583 6.95833 7.3375 6.275C6.57917 5.59167 6.14167 4.75 6.025 3.75C5.375 4.3 4.8 4.87083 4.3 5.4625C3.8 6.05417 3.37917 6.65417 3.0375 7.2625C2.69583 7.87083 2.4375 8.49167 2.2625 9.125C2.0875 9.75833 2 10.3833 2 11ZM8 12.3L6.575 13.7C6.39167 13.8833 6.25 14.0917 6.15 14.325C6.05 14.5583 6 14.8 6 15.05C6 15.5833 6.19583 16.0417 6.5875 16.425C6.97917 16.8083 7.45 17 8 17C8.55 17 9.02083 16.8083 9.4125 16.425C9.80417 16.0417 10 15.5833 10 15.05C10 14.7833 9.95 14.5375 9.85 14.3125C9.75 14.0875 9.60833 13.8833 9.425 13.7L8 12.3ZM8 0V3.3C8 3.86667 8.19583 4.34167 8.5875 4.725C8.97917 5.10833 9.45833 5.3 10.025 5.3C10.325 5.3 10.6042 5.2375 10.8625 5.1125C11.1208 4.9875 11.35 4.8 11.55 4.55L12 4C13.2333 4.7 14.2083 5.675 14.925 6.925C15.6417 8.175 16 9.53333 16 11C16 13.2333 15.225 15.125 13.675 16.675C12.125 18.225 10.2333 19 8 19C5.76667 19 3.875 18.225 2.325 16.675C0.775 15.125 0 13.2333 0 11C0 8.85 0.720833 6.80833 2.1625 4.875C3.60417 2.94167 5.55 1.31667 8 0Z" fill="#B61B4A" />
                  </svg>
                  Flash Deals for You</span>
                <div className="text-[13px] text-[#64748B]">Ends in: <span className="bg-[#B61B4A] text-white text-[12px] font-[700] px-[10px] py-[4px] rounded-[6px] ml-[4px]">08 : 45 : 12</span></div>
              </div>
              <div className="p-[16px] flex flex-col gap-[12px] divide-y divide-[#F1F5F9]">
                {flashDeals.map((d, i) => (
                  <div key={i} className={i > 0 ? "pt-[12px]" : ""}>
                    <FlashCard {...d} />
                  </div>
                ))}
              </div>
            </div>

            {/* Hotel Cards */}
            {hotels.map((h, i) => <HotelCard key={i} {...h} />)}

            {/* Pagination */}
            <div className="flex items-center justify-center gap-[4px] py-[16px]">
              {["‹", "1", "2", "3", "...", "12", "›"].map((p, i) => (
                <button key={i} className={`w-[36px] h-[36px] rounded-[8px] text-[14px] font-[500] ${p === "1" ? "bg-[#005CBD] text-white" : "text-[#424753] hover:bg-[#F1F5F9]"}`}>{p}</button>
              ))}
            </div>
          </main>
        </div>
      </div>

    </div>
  )
}