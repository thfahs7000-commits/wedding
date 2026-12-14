/**
 * Modern Minimal Wedding Invitation Configuration
 *
 * Edit the values below to customize your wedding invitation.
 * Image files should be placed in the corresponding images/ subfolders
 * using sequential filenames (1.jpg, 2.jpg, ...).
 * The code auto-detects images by trying sequential filenames.
 *
 * Image folder conventions:
 *   images/hero/1.jpg       - Main wedding photo (single file)
 *   images/story/1.jpg, ... - Story section photos (auto-detected)
 *   images/gallery/1.jpg, . - Gallery photos (auto-detected)
 *   images/location/1.jpg   - Venue/map image (single file)
 *   images/og/1.jpg         - Kakao share thumbnail (single file)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 메인 (히어로) ──
  groom: {
    name: "구모세",
    nameEn: "구모세",
    father: "구대규",
    mother: "김혜숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "노명랑",
    nameEn: "노명랑",
    father: "노표숙",
    mother: "한천숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2027-03-06",
    time: "13:20",
    venue: "삼산월드웨딩컨벤션센터",
    hall: "삼산월드컨벤션홀",
    address: "인천 부평구 체육관로 60 삼산월드컨벤션 웨딩홀",
    tel: "0507-1498-3307",
    mapLinks: {
      kakao: "https://place.map.kakao.com/1457101294",
      naver: "https://map.naver.com/p/search/%EC%82%BC%EC%82%B0%EC%9B%94%EB%93%9C%EC%BB%A8%EB%B2%A4%EC%85%98%EC%84%BC%ED%84%B0?c=18.09,0,0,0,dh"
    }
  },

  // ── 인사말 ──
  invitation: {
    title: "소중한 분들을 초대합니다",
    message: "평생을 함께하고 싶은 사람을 만났습니다.\n하나님의 선하신 인도하심 가운데 만난 저희 두 사람이\n서로를 아껴주고 이해하며 돕는 배필이 되어\n아름다운 믿음의 가정을 이루고자 합니다.\n새 인생을 시작하는 더없이 소중한 이 자리에\n기쁜 마음으로 오셔서 축복해 주시면\n그 감사함을 오래도록 따뜻이 간직하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "우리의 이야기",
    content: "서로 다른 길을 걷던 두 사람이\n하나의 길을 함께 걷게 되었습니다.\n\n여러분을 소중한 자리에 초대합니다."
  },

  // ── 오시는 길 ──
  // (mapLinks는 wedding 객체 내에 포함)

  // ── 마음 전하실 곳 ──
  accounts: {
    groom: [
      { role: "신랑", name: "구모세", bank: "국민은행", number: "636102-01-354394" },
      { role: "아버지", name: "구대규", bank: "OO은행", number: "000-000-000000" },
      { role: "어머니", name: "김혜숙", bank: "OO은행", number: "000-000-000000" }
    ],
    bride: [
      { role: "신부", name: "노명랑", bank: "OO은행", number: "000-000-000000" },
      { role: "아버지", name: "노표숙", bank: "OO은행", number: "000-000-000000" },
      { role: "어머니", name: "한천숙", bank: "OO은행", number: "000-000-000000" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  kakaoShare: {
    jsKey: "",
    title: "결혼식에 초대합니다",
    description: ""
  }
};
