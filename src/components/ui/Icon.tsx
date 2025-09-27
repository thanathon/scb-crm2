import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faChevronDown,
  faSignOutAlt,
  faCheck,
  faList,
  faLock,
  faEnvelope,
  faEye,
  faEyeSlash,
  faSpinner,
  faSignInAlt,
  faCode,
  faCog,
  faCheckCircle,
  faUser,
  faShield,
  faPalette,
  faRocket,
  faBars,
  faTimes,
  faPlus,
  faUpload,
  faSearch,
  faBell,
  faChartLine,
  faUsers,
  faClipboard,
  faBullhorn,
  faChartBar,
  faTrophy,
  faDollarSign,
  faPercent,
  faClock,
  faCake,
  faPhone,
  faExclamationTriangle,
  faHandshake,
  faFileInvoice,
  faUserPlus,
  faArrowRight,
  faHeart,
  faCar,
  faQuestionCircle,
  faChartPie,
  faCalendar,
  faRobot,
  faComment,
  faPaperPlane,
  faEdit,
  faChevronLeft,
  faEllipsisVertical,
  faRotateRight,
  faArrowLeft,
  faUserSlash,
  faLightbulb,
  faCalendarDays,
  faMessage,
  faVideo,
  faShieldHalved,
  faCalendarPlus,
  faXmark,
  faChevronRight,
  faDownload,
  faFileImport,
  faInbox,
  faStar,
  faFilter,
  faArrowsRotate,
  faTag,
  faArchive,
  faSort,
  faSortUp,
  faSortDown,
  faUserTie,
  faClipboardList
} from '@fortawesome/free-solid-svg-icons'
import { cn } from '@/lib/utils'

// Icon name mapping to FontAwesome icons
const iconMap = {
  // Navigation & UI
  'chevron-down': faChevronDown,
  'sign-out': faSignOutAlt,
  'sign-out-alt': faSignOutAlt,
  'sign-in': faSignInAlt,
  'user': faUser,
  'bars': faBars,
  'times': faTimes,

  // Form & Input
  'envelope': faEnvelope,
  'lock': faLock,
  'eye': faEye,
  'eye-slash': faEyeSlash,
  'search': faSearch,

  // Status & Feedback
  'check': faCheck,
  'check-circle': faCheckCircle,
  'spinner': faSpinner,
  'bell': faBell,
  'exclamation-triangle': faExclamationTriangle,

  // Features & Content
  'list': faList,
  'code': faCode,
  'cog': faCog,
  'shield': faShield,
  'shield-halved': faShieldHalved,
  'shield-heart': faShield, // Using shield as fallback
  'palette': faPalette,
  'rocket': faRocket,
  'plus': faPlus,
  'file-import': faFileImport,
  'download': faDownload,
  'inbox': faInbox,
  'star': faStar,
  'filter': faFilter,
  'arrows-rotate': faArrowsRotate,
  'tag': faTag,
  'archive': faArchive,
  'sort': faSort,
  'sort-up': faSortUp,
  'sort-down': faSortDown,

  // Dashboard specific
  'chart-line': faChartLine,
  'chart-bar': faChartBar,
  'chart-pie': faChartPie,
  'users': faUsers,
  'user-tie': faUserTie,
  'clipboard-list': faClipboardList,
  'bullhorn': faBullhorn,
  'trophy': faTrophy,
  'dollar-sign': faDollarSign,
  'percentage': faPercent, // Using percent as fallback
  'clock': faClock,
  'birthday-cake': faCake, // Using cake as fallback
  'phone': faPhone,
  'handshake': faHandshake,
  'file-invoice': faFileInvoice,
  'file-invoice-dollar': faFileInvoice, // Using file-invoice as fallback
  'user-plus': faUserPlus,
  'calendar-plus': faCalendarPlus,
  'calendar-days': faCalendarDays,
  'arrow-right': faArrowRight,
  'arrow-left': faArrowLeft,
  'chevron-left': faChevronLeft,
  'chevron-right': faChevronRight,
  'heart-pulse': faHeart, // Using heart as fallback
  'car': faCar,
  'question-circle': faQuestionCircle,
  'robot': faRobot,
  'comment': faComment,
  'paper-plane': faPaperPlane,
  'pen': faEdit,
  'ellipsis-vertical': faEllipsisVertical,
  'refresh': faRotateRight,
  'user-slash': faUserSlash,
  'lightbulb': faLightbulb,
  'message': faMessage,
  'video': faVideo,
  'x': faXmark,
} as const

export type IconName = keyof typeof iconMap

export interface IconProps {
  name: IconName
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  spin?: boolean
  color?: string
}

const sizeClasses = {
  xs: 'w-3 h-3',
  sm: 'w-4 h-4', 
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
  xl: 'w-8 h-8',
  '2xl': 'w-12 h-12'
}

export const Icon: React.FC<IconProps> = ({ 
  name, 
  className, 
  size = 'md', 
  spin = false,
  color,
  ...props 
}) => {
  const icon = iconMap[name]
  
  if (!icon) {
    console.warn(`Icon "${name}" not found in iconMap`)
    return null
  }

  return (
    <FontAwesomeIcon
      icon={icon}
      className={cn(sizeClasses[size], className)}
      spin={spin}
      color={color}
      {...props}
    />
  )
}

export default Icon
