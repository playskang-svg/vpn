---
title: "IPv6 유출이란? VPN 켜도 내 IP가 보이는 이유와 확인법"
description: "IPv6 유출은 VPN이 IPv4만 터널로 보내고 IPv6는 그대로 내보낼 때 생깁니다. 연결 전후 IPv6 주소 비교 3단계와 차단 설정을 공식 문서 기준으로 정리했습니다."
date: 2027-01-07
thumbnail: /info/thumbnails/ipv6-leak-vpn-guide.png
tags: ["security-basics"]
cta: "IPv6 유출 방지가 기본으로 켜진 VPN, 가격부터 비교해 보시겠어요?"
---

IPv6 유출은 VPN이 IPv4 트래픽만 터널로 보내고 IPv6 트래픽은 원래 인터넷으로 내보낼 때 생깁니다. 이때 접속한 사이트는 VPN 서버 주소와 함께 통신사가 준 진짜 IPv6 주소를 볼 수 있습니다.

확인은 간단합니다. VPN을 켜기 전과 후에 IPv6 주소를 비교해서, 원래 주소가 그대로 보이면 유출입니다.

> **3줄 요약**
> - IPv6 유출은 IPv4만 보호하고 IPv6는 터널 밖으로 나가는 상황입니다.
> - NordVPN·PIA 등은 IPv6를 막는 방식, Proton·Windscribe는 지원 서버에서 IPv6를 터널로 보내는 방식을 씁니다.
> - 연결 전후 주소 비교로 5분 안에 확인할 수 있습니다.

## IPv6 유출은 왜 생기나요?

인터넷 주소 체계는 IPv4와 IPv6 두 가지가 함께 쓰입니다. 통신사가 두 가지를 모두 주는데 VPN이 IPv4만 처리하면, IPv6를 지원하는 사이트에 접속할 때 운영체제가 IPv6 경로를 먼저 고를 수 있습니다.

2015년 PETS 학회 논문은 운영체제가 IPv4와 IPv6 주소를 모두 받으면 대개 IPv6를 우선하고, 이때 VPN이 바꿔 둔 IPv4 경로표를 거치지 않는다고 설명했습니다. VPN 앱이 정상으로 "연결됨"을 띄워도 일부 통신은 터널 밖으로 나가는 셈입니다.

## VPN 회사들은 IPv6를 어떻게 처리하나요?

방식은 크게 두 가지입니다. IPv6를 아예 막거나, IPv6까지 터널로 보내는 것입니다. 2026년 12월 11일 각 사 공식 안내를 기준으로 정리했습니다.

| 서비스 | 처리 방식 | 공식 안내 요지 |
|---|---|---|
| NordVPN | 차단 | IPv6 인터페이스를 막고 IPv4만 암호화 |
| PIA | 차단 | 연결 중 IPv6 자동 비활성화, 끌 수 없음 |
| Windscribe | 지원 시 터널, 아니면 차단 | 유료 위치·WireGuard에서 IPv6 라우팅 |
| Proton VPN | 지원 또는 유출 방지 | 윈도우는 IPv6 지원 기본 꺼짐, 유출 방지 유지 권장 |

출처: [NordVPN 고객센터](https://support.nordvpn.com/hc/es/articles/20282567431185-How-to-avoid-an-IPv6-Leak-with-NordVPN), [PIA 지원](https://helpdesk.privateinternetaccess.com/hc/en-us/articles/46777101512987-Why-Do-You-Block-IPv6), [Windscribe](http://windscribe.com/knowledge-base/articles/does-windscribe-block-or-support-ipv6-traffic), [Proton VPN](https://protonvpn.com/support/prevent-ipv6-vpn-leaks)

## 내 VPN이 IPv6를 흘리는지 어떻게 확인하나요?

NordVPN 공식 블로그가 안내하는 순서는 세 단계입니다.

1. VPN을 끈 상태에서 IPv6 확인 사이트에 접속해 공인 IPv6 주소가 있는지 봅니다.
2. VPN을 연결합니다.
3. 같은 사이트에서 다시 확인합니다.

원래 IPv6 주소가 사라졌거나, VPN이 준 IPv6 주소로 바뀌었다면 통과입니다. 원래 주소가 그대로 남아 있으면 유출 가능성이 있습니다. DNS 쪽 유출도 함께 보려면 [DNS 유출 테스트 가이드](/info/dns-leak-test-guide/)를 같이 확인하세요.

## 유출이 확인되면 어떻게 하나요?

먼저 VPN 앱 설정에서 IPv6 유출 방지 항목이 꺼져 있지 않은지 봅니다. Proton VPN은 이 항목을 켜 두라고 안내합니다.

앱 대신 수동 설정(라우터, 서드파티 클라이언트)을 쓴다면 책임이 사용자에게 넘어옵니다. Windscribe는 수동 구성에서는 IPv6가 터널 밖으로 새지 않는지 사용자가 직접 확인해야 한다고 밝혔습니다. 이럴 때는 기기에서 IPv6를 끄는 방법도 있습니다. NordVPN 고객센터는 IPv6를 꺼도 대부분 서비스가 IPv4로 접속되므로 체감 차이가 거의 없다고 안내합니다.

## IPv6 유출 방지가 끊김 보호와 같은 건가요?

다른 기능입니다. 킬 스위치는 VPN 연결이 끊겼을 때 인터넷을 막는 기능이고, IPv6 유출 방지는 연결된 상태에서 IPv6 통신만 따로 새는 것을 막습니다. 둘 다 켜 두는 편이 안전합니다. 킬 스위치는 [킬 스위치 설명 글](/info/kill-switch-explained/)에 정리돼 있습니다.

## 자주 묻는 질문

**Q. Proton VPN에서 처음 보는 IPv6 주소가 여러 개 보여요.**
A. Proton은 실제 IPv6 주소를 추측하기 어렵게 하려고 가짜 IPv6 주소를 섞어 넣는다고 공식 안내에서 밝혔습니다. 해가 없는 주소입니다.

**Q. 우리 집 인터넷이 IPv6를 안 쓰면 신경 안 써도 되나요?**
A. 공인 IPv6 주소가 없다면 이 유출은 생기지 않습니다. 다만 휴대폰 데이터처럼 네트워크가 바뀌면 상황이 달라질 수 있으니 한 번씩 확인하세요.

**Q. 무료 VPN도 IPv6를 막아 주나요?**
A. 서비스마다 다르고, 공식 문서에 처리 방식이 없으면 확인할 방법이 테스트뿐입니다. 연결 전후 비교를 꼭 해 보세요.

## 결론

IPv6 유출은 VPN이 IPv6를 막지도, 터널로 보내지도 않을 때 생깁니다. 지금 쓰는 VPN에서 연결 전후 IPv6 주소를 비교해 보고, 원래 주소가 보이면 유출 방지 설정부터 켜세요. 처리 방식이 공식 문서에 명확한 서비스를 고르려면 [NordVPN 현재 가격 보기](https://lpweb.kr/click.php?m=nordvpn2&a=A100710018&l=0000&u_id=vpninfobodyipv6leakvpnguide)로 조건을 확인해 보세요.
