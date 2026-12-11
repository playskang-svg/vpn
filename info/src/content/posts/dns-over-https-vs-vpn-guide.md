---
title: "DoH(보안 DNS)와 VPN 차이, 둘 중 하나만 켜도 될까?"
description: "DoH는 사이트 주소를 묻는 DNS 질의만 암호화하고, VPN은 기기와 VPN 서버 사이 통신 전체를 암호화합니다. 크롬 보안 DNS 설정과 VPN과 함께 켤 때 주의점을 정리했습니다."
date: 2027-01-02
thumbnail: /info/thumbnails/dns-over-https-vs-vpn-guide.png
tags: ["security-basics"]
cta: "DNS까지 터널로 보내는 VPN, 가격부터 확인해 보세요"
---

DoH(DNS over HTTPS)는 "이 사이트 주소가 어디냐"고 묻는 DNS 질의만 암호화하고, VPN은 기기에서 VPN 서버까지 오가는 통신 전체를 암호화합니다. 공용 와이파이에서 가짜 사이트로 바꿔치기당하는 것을 막는 데는 DoH만으로도 도움이 되지만, IP 주소를 숨기거나 통신 전체를 보호하지는 못합니다.

VPN을 이미 켰다면 DoH를 따로 켤 필요가 크지 않고, 서비스에 따라서는 오히려 끄라고 안내합니다.

> **3줄 요약**
> - DoH는 IETF 표준(RFC 8484)으로 DNS 질의만 HTTPS로 감쌉니다.
> - VPN은 IP 주소를 바꾸고 DNS를 포함한 통신을 터널로 보냅니다.
> - Proton VPN은 VPN과 DoH를 함께 쓰지 말라고 권하고, Mullvad는 이득이 거의 없다고 설명합니다.

## DNS 질의는 왜 보호해야 하나요?

인터넷 소사이어티(ISOC) 자료는 DNS 통신이 기본적으로 암호화되지 않아 제3자가 내용을 볼 수 있다고 설명합니다. 같은 와이파이에 있는 공격자는 이 질의를 가로채 은행 주소를 가짜 사이트 주소로 바꿔 줄 수도 있습니다.

매일신문(2026년 10월 5일)은 한국인터넷진흥원(KISA)이 이런 수법을 DNS 스푸핑으로 보고, 스마트폰 브라우저에서 암호화 DNS(DoH)를 켜면 막을 수 있다고 안내한다고 보도했습니다. 같은 기사는 KISA가 DoH는 DNS 질의만 암호화한다는 한계도 함께 짚었다고 전했습니다.

## DoH와 VPN은 무엇이 다른가요?

| 항목 | DoH(보안 DNS) | VPN |
|---|---|---|
| 암호화 범위 | DNS 질의만 | 기기와 VPN 서버 사이 전체 |
| 사이트가 보는 IP | 내 실제 IP | VPN 서버 IP |
| 설정 위치 | 브라우저·운영체제 | VPN 앱 |
| 비용 | 무료 | 대부분 유료 |
| 막아 주는 것 | DNS 엿보기·바꿔치기 | 같은 망에서의 통신 엿보기 |

출처: [Internet Society 암호화 DNS 자료](https://www.internetsociety.org/resources/doc/2023/fact-sheet-encrypted-dns), [Chromium DoH 안내](https://www.chromium.org/developers/dns-over-https), 2026년 12월 11일 확인

ISOC는 암호화 DNS 표준을 DoT(DNS over TLS), DoH, DoQ(DNS over QUIC) 세 가지로 나눕니다. DoT는 DNS를 암호화하되 숨기지 않고, DoH와 DoQ는 일반 웹 통신처럼 보이게 만든다고 설명합니다.

## VPN을 켰는데 DoH도 켜야 하나요?

대부분 필요 없습니다. VPN 앱은 DNS 질의도 터널로 보내 VPN 업체의 DNS 서버로 처리합니다. Mullvad는 자사 VPN 위에 암호화 DNS를 더해도 보안 이득은 무시할 만하고 항상 더 느리다고 설명하고, DNS 유출 안내 페이지에서 파이어폭스 사용자는 DoH를 끄라고 권합니다.

Proton VPN은 브라우저 DoH가 켜져 있으면 앱이 DNS 질의를 자사 리졸버로 보낼 수 없어, 그 리졸버에서 작동하는 광고·악성코드 차단 기능이 듣지 않는다며 함께 쓰지 말라고 강하게 권합니다. DNS가 실제로 어디로 가는지는 [DNS 유출 테스트 글](/info/dns-leak-test-guide/)로 확인할 수 있습니다.

## VPN이 없을 때 DoH는 어떻게 켜나요?

크롬은 설정의 개인정보 보호 및 보안 메뉴에서 "보안 DNS 사용"을 켜고 제공자를 고를 수 있습니다. 크로미움 프로젝트는 2020년 데스크톱과 안드로이드 크롬에 DoH를 도입했다고 안내합니다. 구글 퍼블릭 DNS도 RFC 8484 방식의 DoH 주소를 공개하고 있습니다.

## DoH를 켜면 통신사가 내 방문 사이트를 전혀 모르나요?

그렇지 않습니다. 미국 전자프런티어재단(EFF)은 HTTPS 사이트에 접속할 때도 접속 경로에 있는 사업자가 보통 도메인 이름을 볼 수 있다고 설명합니다. DNS를 암호화해도 접속 과정의 다른 정보로 사이트 이름이 드러날 수 있습니다. 통신사가 무엇을 보는지는 [통신사가 보는 정보 글](/info/what-isp-can-see-vpn-https-guide/)에서 자세히 다룹니다.

## 자주 묻는 질문

**Q. DoH를 켜면 인터넷이 느려지나요?**
A. 제공자 서버 위치에 따라 다릅니다. 느리다면 다른 제공자를 골라 보세요.

**Q. 회사 PC에서 보안 DNS가 회색으로 잠겨 있어요.**
A. 회사 정책으로 막아 둔 경우입니다. 관리자 설정을 따르세요.

**Q. VPN 앱의 DNS 기능과 DoH가 충돌하면 어떤 증상이 생기나요?**
A. 광고 차단이 안 되거나 일부 사이트가 열리지 않을 수 있습니다. VPN을 쓸 때는 DoH를 끄고 확인하세요.

## 결론

DoH는 DNS만, VPN은 통신 전체를 보호합니다. VPN이 없을 때는 브라우저 보안 DNS를 켜 두고, VPN을 쓸 때는 VPN의 DNS에 맡기는 편이 서비스 안내와 맞습니다. DNS까지 함께 처리하는 VPN을 찾는다면 [Surfshark 현재 가격 보기](https://lpweb.kr/click.php?m=surfshark&a=A100710018&l=9999&l_cd1=3&l_cd2=0&u_id=vpninfobodydnsoverhttpsvsvpnguide&tu=https%3A%2F%2Fsurfshark.com%2Fko%2Fpricing)를 확인해 보세요.
