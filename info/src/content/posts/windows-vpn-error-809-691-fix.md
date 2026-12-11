---
title: "윈도우 VPN 연결 실패 오류 809·789·720·13806 뜻과 해결법"
description: "윈도우 VPN 연결실패 오류 번호마다 원인이 다릅니다. 809는 UDP 500·4500 포트 차단, 789는 L2TP 보안 협상 실패, 720은 WAN 미니포트 바인딩, 13806은 인증서 문제입니다. 마이크로소프트 공식 문서 기준으로 정리했습니다."
date: 2026-12-31
thumbnail: /info/thumbnails/windows-vpn-error-809-691-fix.png
tags: ["troubleshooting"]
cta: "오류 없이 쓰는 VPN 앱, 가격부터 비교해 보세요"
---

윈도우 VPN 연결실패는 오류 번호만 보면 원인을 상당히 좁힐 수 있습니다. 마이크로소프트 공식 문서 기준으로 809는 방화벽이나 공유기가 UDP 500·4500 포트를 막아 서버가 응답하지 않는 경우, 789는 L2TP 보안 협상 실패, 720은 WAN 미니포트(IP) 어댑터 연결 문제, 13806은 유효한 컴퓨터 인증서가 없는 경우입니다.

> **3줄 요약**
> - 809: 중간 네트워크 장비가 VPN 포트(UDP 500, 4500)를 막음.
> - 789: L2TP 인증·보안 설정 불일치, 또는 다른 VPN이 IKEEXT 서비스를 끔.
> - 720: WAN 미니포트(IP) 바인딩 문제, PowerShell 명령으로 복구.

## 윈도우 VPN 오류 번호별 뜻은?

| 오류 | 뜻 | 먼저 할 일 |
|---|---|---|
| 691 | 사용자 이름·암호 거부 | 자격 증명 확인 |
| 720 | 원격 컴퓨터 연결 불가(프로토콜 미구성) | WAN 미니포트(IP) 바인딩 복구 |
| 789 | L2TP 보안 계층 협상 오류 | 인증 방식·사전 공유 키 확인 |
| 809 | 원격 서버 응답 없음 | 다른 네트워크에서 시험, 포트 확인 |
| 812 | 인증 방식 정책 불일치 | 관리자 문의 |
| 13806 | 유효한 컴퓨터 인증서 없음 | 인증서 설치(관리자) |

출처: [Microsoft Learn: Always On VPN 문제 해결](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/troubleshoot-always-on-vpn), [Microsoft Learn: 원격 접속 문제 해결 안내](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/troubleshoot-remote-access-vpn-and-aovpn-guidance), [Microsoft Learn: 오류 720](https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/troubleshoot-error-720-when-establishing-a-vpn-connection) (2026년 12월 11일 확인)

691과 812는 인증 문제라 [VPN 인증 실패 해결법](/info/vpn-authentication-failed-fix/)에 따로 정리했습니다.

## 오류 809는 어떻게 고치나요?

마이크로소프트는 809가 내 컴퓨터와 서버 사이의 방화벽, NAT, 공유기 중 하나가 VPN 연결을 허용하지 않을 때 난다고 설명합니다. 원인은 UDP 500 또는 4500 포트 차단입니다.

사용자가 할 수 있는 확인은 네트워크를 바꿔 보는 것입니다. 휴대폰 핫스팟에 노트북을 붙여 연결되면, 원래 쓰던 회사·호텔·학교 네트워크가 포트를 막는 것입니다. 이 경우 관리자에게 문의하거나, OpenVPN TCP처럼 다른 포트를 쓰는 VPN 앱 방식을 고려하세요. 관련 원리는 [회사·학교 와이파이에서 VPN이 차단됐을 때](/info/vpn-blocked-network-fix/)에 있습니다.

## 오류 789는 무엇을 확인하나요?

오류 789는 L2TP 연결 시도에서 원격 컴퓨터와 처음 협상하는 중 보안 계층이 처리 오류를 만난 경우입니다. 시스코 메라키 문서는 VPN 속성의 보안 탭에서 허용할 인증 프로토콜이 서버가 요구하는 값과 맞는지 확인하라고 안내합니다.

같은 문서는 제3자 VPN 소프트웨어가 'IKE and AuthIP IPsec Keying Modules(IKEEXT)' 서비스를 꺼 버려 문제가 생길 수 있다고 적고 있습니다. 서비스 관리에서 이 서비스의 시작 유형을 자동으로 바꾸고, 계속 사용 안 함으로 돌아가면 그 VPN 소프트웨어를 지우라고 합니다. 여러 VPN을 깔아 둔 PC라면 [VPN 두 개를 동시에 켜면 안 되는 이유](/info/vpn-double-app-conflict-guide/)도 보세요.

## 오류 720은 어떻게 복구하나요?

마이크로소프트는 오류 720이 장치 관리자에서 정상으로 보여도 WAN 미니포트(IP) 어댑터가 제대로 묶이지 않았을 때 흔히 난다고 설명합니다. 관리자 권한 PowerShell에서 WAN 미니포트(IP) 인터페이스 이름을 확인한 뒤 다음 명령을 실행합니다.

`Enable-NetAdapterBinding -Name "<인터페이스 이름>" -IncludeHidden -AllBindings -ComponentID ms_wanarp`

회사 VPN 서버 쪽에서 IP 주소 풀이 바닥난 경우에도 같은 오류가 날 수 있어, 내 PC를 고쳐도 안 되면 관리자에게 알리세요.

## 앱 VPN을 쓰는데도 연결이 안 되면?

위 오류 번호는 주로 윈도우 내장 VPN과 회사 VPN에서 나옵니다. NordVPN·Surfshark 같은 앱이 '연결 중'에서 멈춘다면 [VPN 연결 중에서 멈출 때](/info/vpn-stuck-connecting-fix/)를 보세요. 브랜드별로는 [NordVPN 로그인 오류](/info/nordvpn-login-error-fix/), [ExpressVPN 연결 안 될 때](/info/expressvpn-not-connecting-fix/)에 정리했습니다.

## 자주 묻는 질문

**Q. 오류 13806은 집에서 고칠 수 있나요?**
A. 마이크로소프트는 IKE가 유효한 컴퓨터 인증서를 찾지 못한 경우라며 네트워크 보안 관리자에게 인증서 설치 방법을 문의하라고 안내합니다. 회사 VPN이라면 IT 부서에 요청하세요.

**Q. 윈도우 업데이트 후 오류가 생겼어요.**
A. 업데이트로 어댑터나 서비스 설정이 바뀐 경우가 있습니다. [업데이트 후 VPN이 안 될 때](/info/vpn-not-working-after-update-fix/)를 참고하세요.

**Q. 전체 오류 목록은 어디서 보나요?**
A. 마이크로소프트 '전화 접속 또는 VPN 연결 오류 코드' 문서에 번호별 의미가 정리돼 있습니다.

## 결론

윈도우 VPN 오류는 번호별로 원인이 달라, 809는 네트워크, 789는 보안 설정, 720은 어댑터 문제부터 보면 됩니다. 회사 VPN의 812·13806은 관리자 영역입니다. 오류 창의 번호를 먼저 메모한 뒤 표에서 해당 줄부터 확인해 보세요.
