import nycSkylineWebp from '../assets/images/nyc_night_skyline_bg_1798195733923.webp';
import spiderClimbingWebp from '../assets/images/spider_hero_climbing_1798195734540.webp';
import heroSkylineWebp from '../assets/images/hero_skyline_swing_1798195162897.webp';
import originDeskWebp from '../assets/images/origin_developer_desk_1798195164452.webp';
import missionMeetingWebp from '../assets/images/mission_video_meeting_1798195165070.webp';
import missionOfficeWebp from '../assets/images/mission_office_system_1798195166501.webp';
import contactSkylineWebp from '../assets/images/contact_beacon_skyline_1798195165905.webp';

export const PORTFOLIO_ASSETS = {
  nycSkyline: nycSkylineWebp,
  spiderClimbing: spiderClimbingWebp,
  heroSkyline: heroSkylineWebp,
  originDesk: originDeskWebp,
  missionMeeting: missionMeetingWebp,
  missionOffice: missionOfficeWebp,
  contactSkyline: contactSkylineWebp,
} as const;

export type PortfolioAssetKey = keyof typeof PORTFOLIO_ASSETS;
