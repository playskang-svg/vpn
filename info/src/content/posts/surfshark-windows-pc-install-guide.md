---
title: "서프샤크 PC 설치 방법: 윈도우 다운로드부터 첫 연결까지 3단계"
description: "서프샤크 윈도우 앱은 다운로드 → Surfshark.Setup 실행 → 로그인 후 빠른 연결(Quick-connect) 순서로 설치합니다. 윈도우 7·8은 레거시 앱, ARM64 PC는 전용 설치 파일을 씁니다."
date: 2027-01-01
thumbnail: /info/thumbnails/surfshark-windows-pc-install-guide.png
tags: ["device-setup", "brand-guides"]
cta: "PC용 VPN을 고른다면 가격부터 확인해 보세요"
---

서프샤크 PC 설치는 **공식 다운로드 페이지에서 윈도우 앱 받기 → Surfshark.Setup 실행 → 로그인 후 빠른 연결(Quick-connect)** 세 단계로 끝납니다. 윈도우 7 이상이면 설치되고, **윈도우 7·8은 레거시 버전 앱**을 따로 받아야 합니다(2026년 10월 29일 갱신된 공식 도움말, 12월 11일 확인).

설치 자체는 몇 분이면 되고, 처음 연결한 뒤 IP가 바뀌었는지만 확인하면 됩니다.

> **3줄 요약**
> - surfshark.com/download/windows 에서 설치 파일을 받습니다.
> - ARM64 프로세서 PC는 두 번째 설치 파일을 고릅니다.
> - 설치 후 로그인하고 Quick-connect를 누르면 가까운 서버에 붙습니다.

## 서프샤크 PC 버전은 어디서 다운로드하나요?

공식 다운로드 페이지(surfshark.com/download/windows)에서 받습니다. 공식 도움말은 프로세서 구조가 ARM64라면 두 번째 다운로드 옵션을 고르라고 안내합니다.

| 내 PC | 받을 파일 |
|---|---|
| 일반 윈도우 10·11 PC | 기본 윈도우 앱 |
| ARM64 프로세서 PC | ARM64용 설치 파일 |
| 윈도우 7·8 | Windows Legacy 앱 |

출처: [How to set up Surfshark VPN on Windows](https://support.surfshark.com/hc/en-us/articles/360009416914-How-to-set-up-Surfshark-VPN-on-Windows), 2026-12-11 확인

공식 페이지가 아닌 곳에서 받은 설치 파일은 변조 위험이 있으니 피하세요. 안전한 다운로드 기준은 [VPN 안전한 다운로드 경로](/info/china-vpn-safe-download-guide/)에도 정리돼 있습니다.

## 윈도우에 설치하는 순서는 어떻게 되나요?

| 단계 | 할 일 |
|---|---|
| 1 | 다운로드 폴더의 Surfshark.Setup 더블클릭 |
| 2 | "앱이 디바이스를 변경하도록 허용" 창에서 예 |
| 3 | 자동 설치가 끝날 때까지 대기 |
| 4 | 앱이 자동으로 열리면 로그인 |
| 5 | Quick-connect 클릭 |

계정이 없다면 앱 첫 화면의 계정 만들기로 가입할 수도 있습니다. 결제 전 체험을 원하면 [서프샤크 무료체험](/info/surfshark-free-trial-guide/)을 먼저 보세요.

## 연결이 제대로 됐는지 어떻게 확인하나요?

앱 위쪽 상태 표시가 연결됨으로 바뀌면 1차 확인은 끝입니다. 서프샤크 도움말은 처음 설정한 뒤 IP 누출 테스트와 DNS 누출 테스트로 한 번 더 확인하라고 권합니다.

DNS 누출 확인 방법은 [DNS 유출 테스트](/info/dns-leak-test-guide/)에서 따로 설명했습니다.

## 설치 후 먼저 켜 두면 좋은 설정은?

앱 설정 → VPN 설정에서 아래 기능을 확인하세요.

- 킬 스위치: VPN이 갑자기 끊기면 인터넷을 차단해 노출을 막습니다.
- CleanWeb: 광고·추적기·악성 사이트를 차단합니다. 자세한 내용은 [서프샤크 클린웹](/info/surfshark-cleanweb-ad-blocker-guide/)에 있습니다.
- Bypasser: 은행 앱처럼 VPN을 거치면 안 되는 프로그램을 빼 둘 수 있습니다.

킬 스위치의 역할은 [킬 스위치가 중요한 이유](/info/kill-switch-explained/)를 참고하세요.

## 설치했는데 연결이 안 되면?

공식 문제 해결 가이드는 서버를 몇 나라 바꿔 보기, 프로토콜 바꾸기(WireGuard, OpenVPN UDP/TCP), 백신 예외 등록, 앱 재설치, IPv6 끄기 순서를 권합니다. 서프샤크는 현재 IPv6를 지원하지 않는다고 적혀 있습니다.

단계별 설명은 [서프샤크 연결 안 될 때 해결법](/info/surfshark-not-connecting-fix/)에 정리했습니다.

[Surfshark 현재 가격 보기](https://lpweb.kr/click.php?m=surfshark&a=A100710018&l=9999&l_cd1=3&l_cd2=0&u_id=vpninfobodysurfsharkwindowspcinstallguide&tu=https%3A%2F%2Fsurfshark.com%2Fko%2Fpricing)

## 자주 묻는 질문

**Q. 맥북에도 같은 방법으로 설치하나요?**
A. 맥은 공식 다운로드 페이지에서 macOS용 앱을 받아 설치합니다. 로그인 후 연결하는 흐름은 윈도우와 같습니다.

**Q. PC 한 대에 앱과 브라우저 확장을 같이 켜도 되나요?**
A. 공식 도움말은 데스크톱 앱과 확장을 동시에 연결하면 오류가 날 수 있다고 안내합니다. 하나만 켜세요.

**Q. 회사 PC에 설치해도 되나요?**
A. 회사 정책에 따라 막혀 있을 수 있습니다. [회사가 개인 VPN을 막는 이유](/info/company-vpn-block-policy-guide/)를 참고하세요.

## 결론

서프샤크 PC 설치는 공식 페이지에서 받은 파일을 실행하고 로그인해 Quick-connect를 누르면 끝납니다. 설치 직후 킬 스위치를 켜고 DNS 누출 테스트를 한 번 해 두세요.

*2026년 12월 11일 서프샤크 공식 윈도우 설치 도움말 기준입니다.*
