---
title: "PPTP·L2TP VPN 아직 써도 될까? 마이크로소프트가 손 뗀 이유"
description: "마이크로소프트는 2024년 10월 PPTP·L2TP를 비권장으로 정하고 2026년 10월 다음 윈도우 서버에서 제거한다고 발표했습니다. NIST는 PPTP를 쓰지 말라고 합니다. 대안과 확인법을 정리했습니다."
date: 2027-01-10
thumbnail: /info/thumbnails/pptp-l2tp-vpn-security-guide.png
tags: ["security-basics"]
cta: "최신 프로토콜을 쓰는 VPN, 가격부터 비교해 보세요"
---

PPTP는 새로 쓰지 않는 것이 맞고, L2TP도 다른 방식으로 옮기는 추세입니다. 미국 NIST의 IPsec VPN 가이드는 PPTP를 사용하지 말아야 한다고 적고 있고, 마이크로소프트는 2024년 10월 8일 윈도우 서버에서 PPTP와 L2TP를 비권장으로 정한 데 이어 2026년 10월 30일 다음 윈도우 서버 버전에서 제거한다고 발표했습니다.

대안으로 마이크로소프트가 권하는 것은 IKEv2와 SSTP입니다. 개인용 VPN이라면 와이어가드나 OpenVPN 계열을 쓰는 앱을 고르면 됩니다.

> **3줄 요약**
> - PPTP는 인증 방식 약점과 낡은 RC4 암호 때문에 쓰지 말라는 권고가 나와 있습니다.
> - L2TP는 자체 암호화가 없어 IPsec과 묶어야 하고, 설정이 잘못되면 약해집니다.
> - 윈도우 서버 2025는 수명 종료(2035년 10월)까지 두 방식을 계속 지원합니다.

## PPTP는 왜 위험한가요?

NIST SP 800-77 개정 1판은 PPTP가 PPP 계층에서 MPPE로 암호화하고, MPPE는 지금은 쓰지 않는 RC4 알고리즘을 40비트나 128비트 키로 쓴다고 설명합니다. 인증에 쓰는 MS-CHAP에서도 연구자들이 심각한 약점을 찾았다고 적고, PPTP를 쓰지 말라고 권고합니다.

블리핑컴퓨터는 마이크로소프트 발표를 전하며 PPTP가 가로챈 인증 해시를 오프라인으로 대입 공격하는 데 취약하다고 정리했습니다.

## L2TP는 무엇이 문제인가요?

L2TP는 터널만 만들고 자체 암호화가 없습니다. 그래서 보통 IPsec과 묶어 L2TP/IPsec으로 씁니다. 블리핑컴퓨터는 L2TP/IPsec도 설정이 잘못되면 공격에 약해질 수 있다고 전했습니다. 마이크로소프트 문서는 보안 기능 부족을 이유로 L2TP와 PPTP 사용을 권하지 않는다고 적고 있습니다.

| 프로토콜 | 현재 평가 | 마이크로소프트 권장 대안 |
|---|---|---|
| PPTP | 사용 금지 권고(NIST) | IKEv2, SSTP |
| L2TP/IPsec | 비권장, 다음 서버 버전에서 제거 | IKEv2, SSTP |
| IKEv2 | 권장 | 해당 없음 |
| SSTP | 권장 | 해당 없음 |

출처: [마이크로소프트 L2TP·PPTP 제거 안내(2026-10-29)](https://support.microsoft.com/en-us/servicing/os/windows/docs/2026/10/l2tp-pptp-removal-article), [NIST SP 800-77r1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf)

## 지금 쓰는 윈도우에서 갑자기 안 되나요?

당장은 아닙니다. 마이크로소프트 안내에 따르면 제거 대상은 윈도우 서버의 원격 접속 서버 기능(RRAS)이고, 윈도우 서버 2025는 수명 주기가 끝나는 2035년 10월까지 두 방식을 계속 지원합니다. 윈도우 서버 2025부터는 새로 설치한 RRAS가 PPTP·L2TP 접속을 기본으로 받지 않지만 필요하면 켤 수 있습니다.

또 이 변경은 윈도우 PC 운영체제(클라이언트)에는 영향이 없고, 나가는 방향의 PPTP·L2TP 연결은 계속 쓸 수 있다고 밝혔습니다.

## 내 VPN이 어떤 프로토콜인지 어떻게 확인하나요?

윈도우 기본 VPN을 쓴다면 설정의 VPN 항목에서 연결 유형을 볼 수 있습니다. 개인용 VPN 앱은 설정의 프로토콜 메뉴에 표시됩니다. 앱 없이 윈도우 내장 기능만 쓰는 방법은 [윈도우 기본 VPN 설정 글](/info/windows-native-vpn-setup-guide/)에 정리돼 있습니다.

공유기 VPN 서버 기능에 PPTP만 켜 두었다면 OpenVPN이나 와이어가드 같은 다른 방식이 있는지 공유기 설정에서 확인해 보세요.

## 자주 묻는 질문

**Q. 무료 VPN 앱이 PPTP를 쓰면 어떻게 하나요?**
A. 다른 프로토콜을 고를 수 없다면 바꾸는 것을 권합니다. [무료 VPN 다운로드 체크리스트](/info/free-vpn-download-checklist/)도 참고하세요.

**Q. L2TP/IPsec은 PPTP보다 낫나요?**
A. 암호화는 IPsec이 담당하므로 PPTP보다 낫지만, 마이크로소프트는 둘 다 IKEv2나 SSTP로 옮기라고 권합니다.

**Q. 아이폰에서 PPTP가 안 보여요.**
A. 현재 iOS 기본 VPN 설정 목록에는 IKEv2, IPsec, L2TP가 있습니다. PPTP 대신 이 중 하나를 쓰세요.

## 결론

PPTP는 쓰지 말고, L2TP는 IKEv2나 최신 앱 기반 프로토콜로 옮기는 것이 공식 권고 흐름입니다. 지금 쓰는 VPN의 프로토콜 이름부터 확인해 보세요. IKEv2의 특징은 [IKEv2/IPsec 글](/info/ikev2-ipsec-vpn-guide/)에서 볼 수 있습니다.
