---
title: "WebRTC 유출이란? VPN 켰는데 브라우저에서 진짜 IP가 보일 때"
description: "WebRTC 유출은 브라우저의 실시간 통신 기능이 STUN 요청을 VPN 밖으로 보내 실제 IP를 드러내는 현상입니다. 5단계 확인법과 브라우저별 차단 방법을 정리했습니다."
date: 2027-01-14
thumbnail: /info/thumbnails/webrtc-leak-vpn-guide.png
tags: ["security-basics"]
cta: "WebRTC 유출까지 막아 주는 VPN, 가격부터 보시겠어요?"
---

WebRTC 유출은 VPN을 켰는데도 브라우저의 화상통화·파일전송 기능(WebRTC)이 실제 IP 주소를 웹사이트에 드러내는 현상입니다. VPN이 고장 난 것은 아니고, WebRTC 통신이 별도 경로로 나가면서 생깁니다.

확인은 VPN을 끄고 켠 상태에서 WebRTC 테스트 결과를 비교하면 됩니다. 켠 상태에서도 원래 공인 IP가 보이면 유출입니다.

> **3줄 요약**
> - WebRTC는 브라우저끼리 직접 통신하려고 STUN 서버에 내 공인 IP를 묻습니다.
> - 이 요청이 VPN 터널 밖으로 나가면 페이지 스크립트가 실제 IP를 읽을 수 있습니다.
> - 192.168로 시작하는 내부 IP만 보이면 유출이 아닙니다.

## WebRTC 유출은 어떻게 생기나요?

WebRTC는 브라우저에 기본으로 들어 있는 실시간 음성·영상·데이터 통신 기술입니다. 두 기기가 서버를 거치지 않고 직접 연결하려면 서로의 주소를 알아야 하므로, 브라우저는 STUN 서버에 "내 공인 IP가 뭐냐"고 묻습니다.

ExpressVPN 공식 블로그(2026년 4월 18일)는 이 STUN 요청이 VPN 터널이 아닌 시스템 네트워크로 바로 나가면, 통신사가 준 실제 공인 IP가 돌아오고 페이지 스크립트가 그 값을 읽을 수 있다고 설명합니다. 페이지는 정상으로 열리고 경고도 없어서 알아채기 어렵습니다.

## 유출 여부는 어떻게 확인하나요?

ExpressVPN WebRTC 테스트 페이지가 안내하는 순서입니다.

| 단계 | 할 일 |
|---|---|
| 1 | VPN을 끄고 WebRTC 테스트 페이지를 엽니다 |
| 2 | 보이는 공인 IP 주소를 적어 둡니다 |
| 3 | 페이지를 닫습니다 |
| 4 | VPN을 연결하고 페이지를 다시 엽니다 |
| 5 | 2단계의 공인 IP가 또 보이면 유출입니다 |

출처: [ExpressVPN WebRTC 유출 테스트](https://www.expressvpn.com/webrtc-leak-test), 2026년 12월 11일 확인

Mullvad는 자체 연결 확인 페이지와 Browserleaks 같은 외부 도구도 안내합니다. 결과에서 Public IP가 비어 있거나 VPN 주소로 나오면 안전한 상태입니다.

## 192.168로 시작하는 주소가 보이면 문제인가요?

아닙니다. 192.168.x.x 같은 주소는 집 공유기 안에서만 쓰는 내부 주소입니다. ExpressVPN은 이런 로컬 IP가 보이는 것은 WebRTC가 켜져 있다는 뜻일 뿐 유출을 의미하지는 않는다고 설명합니다. 주의할 것은 통신사가 준 공인 IP입니다. 공인 IP와 내부 IP의 차이는 [공인 IP와 사설 IP 글](/info/public-private-ip-address-check-guide/)에서 더 자세히 다룹니다.

## 브라우저별로 어떻게 막나요?

가장 쉬운 방법은 WebRTC 보호 기능이 있는 VPN 앱이나 확장 프로그램을 쓰는 것입니다. 직접 막는 방법은 브라우저마다 다릅니다.

- 파이어폭스: Mullvad는 WebRTC를 완전히 끌 수 있는 브라우저가 파이어폭스뿐이라고 안내합니다. 주소창에 about:config를 입력해 관련 항목을 끄는 방식입니다.
- 크롬: 설정에 끄는 메뉴가 없어 WebRTC 제한 확장 프로그램을 씁니다. Avast 지원 문서는 WebRTC Network Limiter 같은 확장을 예로 듭니다.
- 안드로이드 크롬: Mullvad는 내부 IP 노출을 크롬에서는 막을 수 없다고 안내합니다.

## WebRTC를 끄면 불편한 점은 없나요?

있습니다. CyberGhost 지원 문서는 WebRTC를 끄면 줌, 구글 미트, 팀즈 같은 브라우저 화상회의와 화면 공유가 제대로 안 될 수 있다고 안내합니다. 화상회의를 자주 한다면 완전히 끄기보다 유출 방지 기능이 있는 VPN을 쓰고 테스트로 확인하는 편이 낫습니다. 회의 중 화질 문제는 [화상회의 VPN 화질 글](/info/video-conference-vpn-quality-guide/)에서 따로 다룹니다.

## 자주 묻는 질문

**Q. 사파리도 WebRTC 유출이 생기나요?**
A. 사파리도 WebRTC를 지원합니다. 브라우저와 관계없이 테스트 페이지로 확인하는 것이 확실합니다.

**Q. VPN 앱을 켰는데 브라우저 확장도 따로 필요한가요?**
A. 앱이 WebRTC까지 처리하면 필요 없습니다. 테스트에서 공인 IP가 보일 때만 확장이나 브라우저 설정을 추가하세요.

**Q. 유출이 있으면 무엇이 노출되나요?**
A. 접속한 사이트가 실제 공인 IP를 알 수 있습니다. IP로는 대략적인 지역과 통신사가 드러납니다.

## 결론

WebRTC 유출은 브라우저 기능 때문에 생기고, 테스트 한 번으로 확인할 수 있습니다. 지금 브라우저에서 VPN을 켠 채로 WebRTC 테스트를 돌려 원래 공인 IP가 보이는지 확인하세요. 보인다면 유출 방지 기능이 있는 VPN으로 바꾸는 것도 방법입니다. [ExpressVPN 현재 가격 보기](https://lpweb.kr/click.php?m=exvpn&a=A100710018&l=9999&l_cd1=3&l_cd2=0&u_id=vpninfobodywebrtcleakvpnguide&tu=https%3A%2F%2Fwww.expressvpn.com%2Fkr%2Fpricing%3Fproduct_type%3Dvpn)
