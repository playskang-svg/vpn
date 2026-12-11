---
title: "VPN 켜면 프린터·NAS·TV가 안 보일 때: 'LAN에서 보이지 않기' 끄는 법"
description: "VPN을 켜면 집 프린터가 오프라인으로 바뀌고 NAS나 스마트TV가 안 보이는 이유는 로컬 네트워크 차단 기능 때문입니다. NordVPN·Surfshark 공식 안내 기준으로 설정 위치와 애플 기기 주의점을 정리했습니다."
date: 2026-12-30
thumbnail: /info/thumbnails/vpn-printer-lan-device-not-found-fix.png
tags: ["troubleshooting"]
cta: "로컬 네트워크 설정이 쉬운 VPN, 가격부터 비교해 보세요"
---

VPN 켜면 프린터가 오프라인으로 바뀌고 NAS, 스마트TV, 크롬캐스트가 안 보이는 증상은 대개 VPN 앱의 로컬 네트워크 차단 기능 때문입니다. NordVPN은 윈도우에서 와이파이 프린터가 안 될 때 설정, 연결 및 보안에서 'LAN에서 보이지 않기'를 끄라고 안내합니다. 이 기능을 끄면 같은 공유기의 기기와 다시 통신할 수 있습니다.

> **3줄 요약**
> - 'LAN에서 보이지 않기(Invisible on LAN)'가 켜져 있으면 집 안 기기가 막힙니다.
> - 집처럼 믿을 수 있는 네트워크에서만 이 기능을 끄고, 공용 와이파이에서는 켭니다.
> - 맥·아이폰은 이 기능과 애플 VPN 구조 문제가 얽혀 있어 브랜드 안내를 따릅니다.

## VPN이 왜 집 안 기기를 막나요?

VPN은 모든 통신을 암호화 터널로 보냅니다. 프린터와 NAS는 터널 밖 같은 공유기 안에 있으니, 로컬 통신을 허용하지 않으면 찾을 수 없습니다. 공용 와이파이에서는 이 차단이 같은 망의 다른 사람으로부터 기기를 숨겨 주는 보안 기능입니다.

NordVPN은 이 기능을 켜면 컴퓨터, 프린터, TV 같은 다른 네트워크 기기에 접근할 수 없고 에어드롭도 막힌다고 공식 문서에서 밝힙니다.

## 브랜드별 설정 위치는?

| VPN | 기능 이름 | 위치·방법 |
|---|---|---|
| NordVPN 윈도우 | LAN에서 보이지 않기 | 설정 > 연결 및 보안 > 끄기 |
| NordVPN 리눅스 | LAN 탐색 | `nordvpn set lan-discovery enable` |
| Surfshark | Invisible on LAN | 앱 설정(기기별 위치 상이) |
| ExpressVPN 데스크톱 | 로컬 네트워크 접근 허용 | 앱 설정 |

출처: [NordVPN: 윈도우에서 와이파이 프린터가 안 될 때](https://support.nordvpn.com/hc/en-us/articles/19920409516945-I-can-t-use-my-Wi-Fi-printer-while-connected-to-NordVPN-on-Windows), [NordVPN: LAN 비공개 기능 안내](https://support.nordvpn.com/hc/en-us/articles/25202605194257-Invisibility-on-a-local-network-why-we-had-to-build-a-broken-feature), [Surfshark: Invisible on LAN 한계](https://support.surfshark.com/hc/en-us/articles/36162255549074-What-should-you-know-about-Invisible-on-LAN-and-its-limitations) (2026년 12월 11일 확인)

## 설정을 껐는데도 프린터가 안 잡히면?

NordVPN 안내는 다음 단계로 PC와 프린터가 같은 와이파이 주파수(둘 다 2.4GHz 또는 둘 다 5GHz)에 붙어 있는지 확인하고, 윈도우 인쇄 스풀러 서비스를 다시 시작하라고 합니다.

그래도 안 되면 프린터 IP 주소로 직접 추가하는 방법을 안내합니다. 윈도우 설정, 블루투스 및 장치, 프린터 및 스캐너에서 장치 추가, 수동으로 추가를 고르고 프린터 IP를 넣습니다. 분할 터널링으로 프린터 관련 앱을 VPN에서 빼는 방법도 있습니다. [VPN 켜면 특정 앱만 안 될 때](/info/vpn-certain-app-not-working-fix/)를 보세요.

## 맥·아이폰은 왜 더 복잡한가요?

Surfshark와 NordVPN은 애플 VPN 구조의 알려진 문제 때문에 iOS·macOS에서 이 기능이 양날의 칼이라고 설명합니다. 로컬 탐색을 허용하면 에어플레이와 인쇄는 되지만 트래픽이 터널 밖으로 샐 수 있고, 차단을 켜면 iOS 일부 버전에서 인터넷 연결이 끊기거나 앱 업데이트를 받지 못할 수 있다고 안내합니다.

NordVPN은 iOS 17 이상에서 이 기능을 켜면 앱 업데이트가 막혀 인터넷이 끊길 수 있고, 그때는 기기를 재시작해야 한다고 적고 있습니다. 애플 기기에서는 집에서 인쇄할 때만 잠시 끄는 식으로 쓰는 편이 현실적입니다. 맥 설정은 [맥 VPN 설정 방법](/info/mac-vpn-settings-guide/)에 있습니다.

## 공유기에 VPN을 설정한 경우는?

공유기 VPN은 집 안 기기끼리의 통신을 보통 그대로 둡니다. 다만 VPN 공유기를 기존 공유기 아래에 하나 더 붙인 구조라면, 위쪽 공유기의 프린터나 NAS에 닿지 못할 수 있습니다. GL.iNet 공식 문서는 이 경우 'WAN 접근 허용' 또는 VPN 정책 설정으로 상위 망의 프린터·NAS에 접근하라고 안내합니다.

공유기 VPN 구조는 [공유기 VPN 설정 방법 3가지](/info/router-vpn-setup-guide/)에서 정리했습니다.

## 자주 묻는 질문

**Q. 카페에서도 이 기능을 꺼도 되나요?**
A. 권하지 않습니다. 공용 와이파이에서는 같은 망의 다른 기기에 내 PC가 보이지 않게 켜 두는 편이 안전합니다. [공공 와이파이 안전하게 쓰는 법](/info/public-wifi-safety/)을 보세요.

**Q. 크롬캐스트 전송이 안 돼요.**
A. 같은 원리입니다. 로컬 접근을 허용하거나 [구글TV·크롬캐스트 VPN 설정](/info/google-tv-chromecast-vpn-guide/)을 참고하세요.

**Q. 킬 스위치와 관계있나요?**
A. 킬 스위치 방식에 따라 로컬 통신도 막을 수 있습니다. [킬 스위치가 왜 중요한가요](/info/kill-switch-explained/)에서 차이를 설명했습니다.

## 결론

VPN을 켜고 집 프린터나 NAS가 사라지면 'LAN에서 보이지 않기'나 로컬 네트워크 접근 설정을 먼저 보세요. 집에서는 끄고, 공용 와이파이에서는 켜 두는 것이 균형이 맞습니다. 지금 VPN 앱 설정에서 LAN 또는 로컬 네트워크라는 단어가 들어간 항목을 찾아보세요.
