---
title: "익스프레스VPN Lightway란? UDP·TCP 차이와 와이어가드 대신 쓰는 이유"
description: "Lightway는 익스프레스VPN이 직접 만든 VPN 프로토콜로, UDP와 TCP를 모두 지원하고 Rust로 다시 구현됐습니다. 자동 설정에서 대부분 Lightway가 선택되며, 전용 IP는 Lightway에서만 작동합니다."
date: 2026-12-20
thumbnail: /info/thumbnails/expressvpn-lightway-protocol-guide.png
tags: ["brand-guides", "security-basics"]
cta: "Lightway를 직접 써 보고 싶다면 요금제 가격부터 확인해 보세요"
---

Lightway는 **익스프레스VPN이 직접 개발한 VPN 프로토콜**입니다. 공식 설명에 따르면 **UDP와 TCP를 모두 지원**해 UDP가 막힌 네트워크에서도 쓸 수 있고, 최근 **Rust 언어로 다시 구현**됐습니다. 앱의 기본값 "자동"을 두면 대부분 Lightway가 선택됩니다(2026년 12월 11일 공식 페이지 기준).

> **3줄 요약**
> - 평소에는 자동, 막히면 Lightway UDP → TCP 순서로 바꿉니다
> - 와이어가드는 UDP만 지원하지만 Lightway는 TCP도 됩니다
> - 전용 IP를 쓰면 Lightway에서만 연결됩니다

## 익스프레스VPN Lightway는 어떤 프로토콜인가요?

공식 Lightway 페이지는 "항상 켜 두는 환경"을 위해 만든 자체 프로토콜이라고 소개합니다. 빠르고, 배터리를 덜 쓰고, 코드가 가벼워 감사와 유지보수가 쉽다는 것이 회사 설명입니다.

원래 C 언어로 작성됐다가 보안과 성능을 위해 Rust로 다시 구현했다고 공식 발표했습니다. AircoveOS v5 소개 페이지에는 Lightway가 미국 표준기술연구소(NIST)가 확정한 양자 내성 암호 ML-KEM을 쓴다고 적혀 있습니다.

## Lightway UDP와 TCP는 무엇이 다른가요?

| 구분 | Lightway UDP | Lightway TCP |
|---|---|---|
| 특징 | 일반적으로 더 빠름 | 연결 안정성 우선 |
| 쓰는 상황 | 기본 시도 | UDP가 막힌 와이파이 |
| 공식 시도 순서 | 1순위(자동 다음) | 2순위 |

공식 프로토콜 설명은 TCP가 UDP보다 느릴 수 있지만 특정 네트워크에서 더 잘 연결된다고 설명합니다. 회사·학교·호텔 와이파이에서 연결이 계속 실패하면 TCP로 바꿔 볼 만합니다.

## 와이어가드나 오픈VPN과 비교하면 어떤가요?

익스프레스VPN 앱은 Lightway 외에도 WireGuard, OpenVPN을 지원하고, iOS와 라우터 앱에서는 IKEv2도 쓸 수 있습니다.

| 프로토콜 | UDP/TCP | 익스프레스VPN 지원 기기(공식) |
|---|---|---|
| Lightway | 둘 다 | 전 앱 |
| WireGuard | UDP만 | iOS, 안드로이드, 윈도우, 맥, 리눅스, 애플TV |
| OpenVPN | 둘 다 | 안드로이드, iOS, 윈도우, 맥, 리눅스, 애플TV, 라우터 |
| IKEv2 | - | iOS, 라우터 앱 |

익스프레스VPN은 와이어가드를 자체적으로 손봐 연결마다 새 암호 키와 내부 IP를 쓰도록 했다고 설명합니다. 프로토콜 전반의 원리는 [VPN 프로토콜 비교](/info/vpn-protocol-comparison-guide/)와 [와이어가드란 무엇인가](/info/wireguard-vpn-protocol-guide/)에 정리했습니다.

## Lightway는 어떻게 고르나요?

공식 연결 오류 도움말 기준입니다.

- PC(윈도우·맥·리눅스): VPN 탭 > VPN Protocol 위젯 > 원하는 프로토콜
- 모바일: VPN 탭 > Protocol 위젯 > 원하는 프로토콜
- 자동이 아닌 항목을 고르면 확인 창이 뜨고, Change Anyway를 누릅니다

광고·추적기 차단(고급 보호)을 켠 상태에서는 자동과 Lightway만 선택할 수 있다고 중국 접속 안내 페이지가 설명합니다.

## Lightway만 써야 하는 경우가 있나요?

있습니다. 공식 연결 오류 도움말은 **전용 IP 주소는 Lightway 프로토콜에서만 작동**한다고 명시합니다. 전용 IP를 샀는데 연결이 안 된다면 프로토콜부터 확인하세요.

중국처럼 차단이 강한 곳에서 안드로이드 앱은 자동과 Lightway TCP만 안내됩니다. 자세한 내용은 [익스프레스VPN 중국 접속](/info/expressvpn-china-connection-guide/)을 참고하세요.

[ExpressVPN 현재 가격 보기](https://lpweb.kr/click.php?m=exvpn&a=A100710018&l=9999&l_cd1=3&l_cd2=0&u_id=vpninfobodyexpressvpnlightwayprotocolguide&tu=https%3A%2F%2Fwww.expressvpn.com%2Fkr%2Fpricing%3Fproduct_type%3Dvpn)

## 자주 묻는 질문

**Q. 다른 VPN 앱에서도 Lightway를 쓸 수 있나요?**
A. Lightway는 익스프레스VPN 자체 프로토콜이라 다른 브랜드 앱의 프로토콜 목록에는 보통 없습니다. 다른 브랜드는 와이어가드 기반 자체 프로토콜 등을 씁니다.

**Q. 자동으로 두면 항상 Lightway인가요?**
A. 공식 표현은 "대개 Lightway"입니다. 네트워크 상황에 따라 다른 프로토콜이 선택될 수 있습니다.

**Q. 속도가 느릴 때 프로토콜을 바꾸면 도움이 되나요?**
A. 도움이 될 수 있지만 서버 위치 영향이 더 큰 경우가 많습니다. [익스프레스VPN 연결 안 될 때](/info/expressvpn-not-connecting-fix/)도 함께 보세요.

## 결론

Lightway는 익스프레스VPN 자체 프로토콜로, 평소에는 자동 설정에 맡기면 됩니다. 연결이 막히는 와이파이에서는 Lightway TCP로, 전용 IP를 쓸 때는 반드시 Lightway로 맞춰 두세요.

*2026년 12월 11일 ExpressVPN Lightway 페이지, 프로토콜 설명, 연결 오류 도움말 기준입니다.*
