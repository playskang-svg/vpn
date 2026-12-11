---
title: "VPN 켜면 특정 앱만 안 될 때: 분할 터널링으로 그 앱만 빼는 법"
description: "VPN을 켜면 은행·배달·OTT 같은 특정 앱만 안 되는 경우, 앱이 VPN IP를 막는 것이 원인인 경우가 많습니다. NordVPN·Surfshark 공식 안내 기준 분할 터널링 설정 위치와 주의점을 정리했습니다."
date: 2026-12-22
thumbnail: /info/thumbnails/vpn-certain-app-not-working-fix.png
tags: ["troubleshooting"]
cta: "분할 터널링을 지원하는 VPN, 가격부터 비교해 보세요"
---

VPN 켜면 특정 앱만 안 되는 증상은 대개 그 앱이 VPN 서버 IP를 막거나, 해외 IP로 보고 접속을 거부하기 때문입니다. 이럴 때는 VPN을 통째로 끄지 말고 분할 터널링으로 그 앱만 VPN 밖으로 빼면 됩니다. NordVPN은 안드로이드·안드로이드TV·윈도우에서, Surfshark는 윈도우·맥·안드로이드·iOS에서 이 기능을 제공한다고 안내합니다.

> **3줄 요약**
> - 웹사이트만 안 열리면 사이트 차단, 앱만 안 되면 앱 차단으로 나눠 봅니다.
> - 분할 터널링(Surfshark는 Bypasser)으로 문제 앱을 VPN에서 제외합니다.
> - 안드로이드 'VPN 없는 연결 차단'을 켜면 분할 터널링이 작동하지 않습니다.

## 특정 앱만 안 되는 이유는?

은행, 증권, 결제 앱은 부정 접속을 막으려고 VPN 서버 IP나 해외 IP를 걸러 내는 경우가 많습니다. 국내 OTT는 해외 IP에서 재생을 막습니다. 앱 자체에는 문제가 없고, VPN이 바꾼 IP가 앱의 기준에 걸린 것입니다.

웹사이트에서 같은 일이 생기는 경우는 [VPN 켜니까 특정 사이트만 안 열릴 때](/info/vpn-specific-site-blocked-fix/)에, 사이트마다 차단 강도가 다른 이유는 [사이트마다 VPN 차단 강도가 다른 이유](/info/vpn-site-category-blocking-guide/)에 정리했습니다.

## 분할 터널링은 어디서 켜나요?

| VPN | 기능 이름 | 지원 기기 | 위치 |
|---|---|---|---|
| NordVPN | 분할 터널링 | 안드로이드, 안드로이드TV, 윈도우 | 설정 > 분할 터널링 |
| NordVPN 브라우저 확장 | VPN에서 제외 | 크롬·엣지·파이어폭스 | 확장 팝업 |
| Surfshark | Bypasser | 윈도우, 맥, 안드로이드, iOS | 설정 > VPN 설정 > Bypasser |

출처: [NordVPN 분할 터널링 안내](https://nordvpn.com/features/split-tunneling), [NordVPN 고객지원: 분할 터널링 사용법](https://support.nordvpn.com/hc/en-us/articles/19618692366865-What-is-Split-Tunneling-and-how-to-use-it-with-NordVPN), [Surfshark Bypasser 안내](https://surfshark.com/features/bypasser) (2026년 12월 11일 확인)

## NordVPN 안드로이드에서 앱 빼는 순서는?

NordVPN 고객지원 기준입니다.

1. 프로필 아이콘을 누르고 설정을 엽니다.
2. VPN 연결 설정에서 분할 터널링을 고릅니다.
3. 스위치를 켭니다.
4. VPN의 영향을 받지 않을 앱을 고릅니다.

윈도우는 앱 왼쪽 아래 톱니바퀴에서 설정을 열고, 분할 터널링을 켠 뒤 제외할 앱을 추가합니다. 안드로이드TV는 설정의 분할 터널링에서 앱을 누르면 예외 목록으로 옮겨집니다.

## Surfshark Bypasser는 두 가지 모드가 있나요?

Surfshark 안드로이드 설정 안내에 따르면 Bypasser는 두 모드가 있습니다. VPN 우회(Bypass VPN)는 고른 앱과 사이트만 VPN을 쓰지 않고, VPN 경유(Route via VPN)는 고른 앱과 사이트만 VPN을 쓰고 나머지는 일반 연결을 씁니다.

국내 앱 대부분을 그냥 쓰고 해외 앱 하나만 VPN이 필요하다면 VPN 경유 모드가 관리하기 편합니다. Surfshark 기능 전반은 [Surfshark 연결 안 될 때](/info/surfshark-not-connecting-fix/)도 함께 참고하세요.

## 분할 터널링이 안 먹힐 때 확인할 것은?

Surfshark는 안드로이드의 'VPN 없는 연결 차단'을 켜면 시스템이 모든 트래픽을 VPN 터널로만 보내기 때문에 Bypasser가 작동하지 않는다고 안내합니다. 분할 터널링을 쓰려면 이 설정을 꺼야 합니다. 설정 위치는 [갤럭시 VPN 설정 방법](/info/galaxy-vpn-settings-guide/)에 있습니다.

앱을 제외한 뒤에도 안 되면 앱을 완전히 종료했다가 다시 여세요. 이미 연결된 세션은 이전 경로를 그대로 쓰는 경우가 있습니다. 위치 권한이나 유심 국가를 따로 확인하는 앱은 분할 터널링과 관계없이 막힐 수 있습니다.

## 분할 터널링을 쓰면 보안은 괜찮나요?

제외한 앱은 VPN 보호를 받지 않습니다. 공용 와이파이에서 은행 앱을 제외했다면 그 앱의 통신은 앱 자체 암호화에만 의존합니다. 은행 앱은 대부분 자체 암호화를 쓰지만, 꼭 필요한 앱만 제외하는 편이 좋습니다.

해외에서 한국 은행 앱이 막히는 경우는 반대로 한국 서버가 필요할 수 있습니다. [해외에서 한국 은행 앱 안 될 때](/info/korean-banking-app-abroad-vpn/)를 보세요.

## 자주 묻는 질문

**Q. 아이폰 NordVPN에도 분할 터널링이 있나요?**
A. 확인한 NordVPN 공식 페이지는 안드로이드, 안드로이드TV, 윈도우만 적고 있어 아이폰 지원은 안내되지 않습니다.

**Q. 프린터나 스마트 TV 같은 집 기기만 안 되면요?**
A. 앱 문제가 아니라 로컬 네트워크 접근 설정 문제일 수 있습니다. [VPN 켜면 프린터·NAS가 안 보일 때](/info/vpn-printer-lan-device-not-found-fix/)를 보세요.

**Q. 메일 앱만 발송이 안 되면요?**
A. VPN 회사가 25번 포트를 막아서일 수 있습니다. [VPN 켜고 메일 발송 안 될 때](/info/vpn-email-send-fail-smtp-fix/)를 참고하세요.

## 결론

특정 앱만 안 되면 그 앱이 VPN IP를 막는 것이니, 분할 터널링으로 해당 앱만 VPN에서 빼면 됩니다. 안드로이드에서는 연결 차단 설정을 꺼야 이 기능이 작동합니다. 지금 VPN 앱 설정에서 분할 터널링이나 Bypasser 메뉴를 찾아보세요.
