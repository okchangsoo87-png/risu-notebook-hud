//@name jishim_doyeon_notebook
//@api 3.0
//@version 1.6.2
//@display-name 지심수배 수사 수첩 · 사이드 HUD
//@update-url https://raw.githubusercontent.com/okchangsoo87-png/risu-notebook-hud/main/jishim-doyeon-notebook.js

/*
 * 신도연의 수사 수첩 (v1.6.0 · PocketRisu Plugin API v3.0)
 * - 현장 모니터 카드 삭제: 표지 클릭 시 수첩 바로 열기 (개요 직행)
 * - 표지 펼치기 첫 화면 삭제: 수첩 열면 곧바로 개요 화면 표시
 * - 대형 봇(60~100명) 대응 탭 개편: 상단 4탭 [개요 · 인물 · 이전 기록 · 현장 사진]
 *   + 인물 탭 내 필터(전체/생존/사망) · 보기 전환(카드 4명 / 목록 16명) · 페이지 점프
 * - 상단 검색창 축소(96px) · 백업/복원 제거 → ⚙ 설정 패널('이사하기' 백업/복원 + 도킹/보기/봇 필터)
 * - — 최소화 시 리스헬퍼 스타일 사이드 미니 탭으로 접힘 (클릭 시 보던 페이지 복귀)
 */

(async () => {
  'use strict';

  // ===========================================================================
  // Constants
  // ===========================================================================
  const TARGET_CHA_ID = '2357bca2-b26d-4b3e-90de-b45c2cdf5517';
  const K_PREFS = 'jishim_doyeon_hud_prefs_v2';
  const POLL_MS = 2200;
  const COVER_DATA_URL = "data:image/webp;base64,UklGRlhMAABXRUJQVlA4WAoAAAAQAAAA8QAAjwEAQUxQSGUCAAABkHTbtik9+9z3xUl9NWK7abtv27Zt27b5N5yWbdt2vXtOo1xjVE58I2ICoHEK5lV1kIDgicf3H6j5/uMTQSDvM1H1s7xA3gdsWc2WH4Q9FBY1szx0/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/vuvgAfWtymYMLbJZLZsOUbLbOPmSGzTp28fhD2XNB7ywyWtPs8LBI/fvXkr6Tcvf07Ui2u3wq9fuBjnhUtXb145d+XapatXLkW9fPXypeu34rz+XiI+uXErbd68ezwIUO5AnqRn5m7zhjkRvuzJlRnIE8hTsmH9OBvUKB+ounJYswWtBs6eFnH65EaTZ1XOHcgTa2b2uhNGjR49elTZnIE8aTOQm5Ci5pRYSaTlvdkQXnZgn74x9xnQtgrVaZs3WCpYsETxyMUCxUpkxY8iJd9QtgucEJbXJWGIiJCyFK/xIlJ6DUtBQtbzkqCXRUEAQCZ+AhmKE0T4cU5KsUj6JGQ9p7Cr6iKzU1vw0El8dfVUWA9ns+L6elFYX28rwOhKrB0JT1vfu6vLl2UKW6iwRf/NwjaWhTpiEY7CcrkASD8sH48L2yjvSymI5Xv3jC0iHOlVSf1YCfUAZXR8LDbCa/1YCfWAR4T6T8TXEUuoJzwCZaD+E7FhpZTD/tce8BCegfonhFleFVWOL6PhUQQYZNsgIX5fHUYzvhzKNISoBt5G+S5L4SnGl0P5QIiRyNsgVjXf5WA+GMRM5K2VJZrhUGV4iJPIHFivl+4S6gsPcRNyVQVppY/tDYMEEtTqoeceeEgoGa0A2XIZ/MoFAFZQOCDMSQAAsPcAnQEq8gCQAT49HItEoiGQkrntfCADxLO3JfesEmV5fYbGzNN65Qycf+D9Tf5315ZBrEAyyKwGgNuGGP8u/of48fjk52DNO9M9+4yOXcOEo34a/U+N7tB9yvzu/63rg/tP+V3p/mX/cD9Zve6/6Hrk/wvqAfrd1tHoE/rB60v/u9oz+2/8T9yPZ4wbfzz3jfOXz2fQvc/2af9zwsdjf9L0S+1f7r/G+oHgX82f+L1C/av+w+3f4ifsv/J/qPDV2f/T/9r1FPYb6x/uf8D+9f+b9QP++/zX7u+/X2M/6X5nf4z7Av5r/Tv+d7H/5bxT/wf+g/63+e/LT7BP5P/Z/+H/lv3m/1/0w/3f/n/zv+0/cP3Q/n3+c/73+f/Kr7B/5x/aP+R/h/3y/0P/////3m//L3R/uF7G37Y/9QMokoTTQei4aoVevnSYDRWExcInY0Q3ww0Hd6txyGMftNYr/rNjn77gM2qPTW7xlMWNt+p1gPXrint/hlMC7sOsvewmESFj4CaO+IrvIKCWCs1S8tFxVEGCd2DXuhhfv9s91Xfoa3EhnS9A/folmim/HhivCedE3JKjQGBGILDNoAg4fPcVyJbV9ZVIKnSBQzHj9w2endp07OlEDv7B7IKRN/BsPXr1z9Eqn28785xvmf+EntpcjuEy4dKTEh9lACaE7+xAJ9C+UcYzmmA4fmVFCo8yibipRJ1wg3D+M/ojt5mZxll/ulFr76Gr5tdu00ytl/zkg3VeQB557r5JjlOrZ49uKtb1dvJGnNGOx00a2KoiCdono2B1uDlNdG+J3PgzQsFlPqIscwivPdQ/c0kT2eOARgtFN/u/54KNkFUTv1K/XHynVEIPOYSkKEPzwNjSsNY1eqzfa4UdqTHOZ5JwX9RJ2Zw7oUQKiN+snQDDB/Vz8YXarMqTboG83j6A7bsSggiq7HJIpFuJvtmW0qxeFdhiJgp+sp3bcqWDVN504t0Ktw0Xp+RBP2zy7VMyscFO5yI2hqVbK5g7hQI6hajwR15pflT0U+ZpnKu1OZbDMbAbx5ba2KdH8PxrCh1PdsOwT00gFOBSzuOvboPZ339KN5bGiYV5saYEWdiwrOUCr7m6bzV/+MYNHti4iiTKDDpbYEzNzz5pGQzRV5Cg7gzNVuGEVtDJ27H07cDmOI0PDQXlSclDnuUiqaS89T8G+D+lL3VTp0djAL0mzghQvh+Mplf/9BQiZe4h9QXghxo7lz76riG4hfEz7zU+hoI/+OBfSG/jCAYQGs68DLC8CQvQjwrRYlnVRutrXsrVANiZ5H5OO+lU/LG/cqHz20dUJ8C4gOQs3p71fsEtYRx6KNnmF5neeIK+zG3Yh+1eNCJkXNfspQJoqQ+441zLkPrYx3SVial+bugfNdx+JapMZOT5LKUSds8Ha7OTiCCyGMQqJ//MXRIKzKEaBSY2LjmFb8zbqPQnzSAGg1SUgQPu+7jmrA4IrP18Kmlhnbf7LHwJnXPOemKziyBSsG1RoRVNJvefI5hO/CkgRJJ6RkLekuimeC9jy5ZbHoJCJ42l8nNQ5rB8UN46oae0wdeQVLFmXsN4nEj+PDFniPeGEuQwFnvwj1xf8Li1Sp1kYukfEwufKfiZ0dGKssLOiH4XKBXMJwZnZbMnku3lLgRrgPfNKn6RPl80RCzBND1QL4JHuLujyDQiu8oN9vuHTHYwtssE6TXG1tHla61wQb9jY8z2IW/hL7AwC6GLVmYiuBwC6TjQnX/TYSW3fqHmJ6zvJm91spE5I6/1nSAylvu+V4J48X3+kJNI9hyJ5xJpX7lvs+VoVc1JLHJ2H8n2Tn8xwKg1Jb3iPDOq/ETamDxwA1YDxDLnMxWOxyptk2F8uKHC4jMlw3pbFXO1wDWQ0pOP5Pkij1TnBmCpGnxA2FXNjBeJfUG/lJOL4+RbEmbwEmE6xIc2D0g4vS9St7CxmVE8GyyAu2y49skWMg3EcmAw1c0hlBzrQlNavyhc8W6Tihwhaiway4IugMrkU+VIZbQJAH+IPFONopvuMDWULoZggEzmGYs8lCMTznOSTo36M+VNel4HBDEVzWqwDj9p3iVxL9y/0X4uELlZtdUXGnc0qIxMZoedSw4UiKk1movLkF7U6/fkYuBfAsb2EO2TNVl+UTe/Yrh4qi1n9RWMzkRN2cLmTumxj/+zvSRm9Cb0VDHtBEx2oUcgb5GReKuYdFgwyh8LcxwQwo+T4tIWjifT+BmEVpp59BvgkhqXspph5FQ14IawnaHjEsNLLabZiFZ66vtTS56YhpgmnFoFe9wDYk9EN94HSXyEkeTOTXazQvjAb420kPjQhR0LmJwUwS3O5rwtz68fE07iBftSGZzOLptRNOYs4fAJD0IXcPmDWNIj6DTyNcFslsESe9KUdRO/niMcn41bDaAha62rsRLM0ByWtf0IHdROsKIDVoMCEpNrnXxBBjx237uRL/4lf5XaAooFotqRTvH2lN5t+uQGJDRLuftO+xxJ6r7HuNToZ+lj3b4dWJpn8a4D/7zRHT+NIyni3bZyrtbFiFcthl/1hfbuoSs9zg5n5fX4yApusFvN6JXEok/5cIB+HaOv3MarBULND8HAcfBIKDUIrPT+dfuY1WCodAE8VMdBTfUCnOWyJlvfTLsphSvTzrzQAAD+/lt8MyooicMPdkdGRyxwn+FxAsrrT6xfLVxKmXSCVsIAfw16bFqIVn/d8AGRcTWqIL3E/i4+u/H2reUqydwVpb6vOjY4MJKvDTVdDAw/+4keACs1xA/xua9BvYs0P6zqprT6BmE1FMgRRU8/Gl+9r1vnkO1uBmamznjzxhLCZqaqXSDpDbu+GoOZFWuqMwq7qYFmoqlcIqsZWDX2ssWIkhn0BlC8nJRHZwDdjnRfuV7rYnnW9Ox73+0r4c0J+3Z/fILGjEnGLykEho7JildYYo67hiMi3/6HWulWOZeZtESg/wpoGCer3OewhUjIRsrPRIcn2y64UO8XpEZ4OaSF4AdOv3z88YMTe61YnNUQGsy2wLY80aw+DsbWkmz+oPXodYRMLDEf/Jb+jlf3WROAxVTzm9p9bsM3GkeSasLlU8IGY2G+OuFgGJel649A8tkXEoeSzUY3PkRoFKrsXFiOvMk/QwfQRO5tHx07EBskEHIPSy8lJBgpPvgpaMro4mLNN9MnBjc6zwOlSXrniwPxrbtLZ1KCaXgRO/llul5DE+FDetmpTYpyKBYYtKLMSZ5kHcoqvvVysjK+mwTb1wKoCecfSrIP9T3YRv6QydIaSh/JRz0Uv/H2gI6VI7pX8UqXgbJEmlrLKInWLB9Xf/2RYX8lbOHakSb9Qq6vBgNpgJ93vjYTYT8MW8gtsKFFnHAQRIsvd4vq+vv/XdrfwDXmXBCSwhQuCU3syYJTMKgHVw35ejue8dkXmSOy/UAD/BaQ6ft2z87ugiUQpgY+1LwsDdKjQmqaDvd8+sYuiat1PhfWXq970UJxQ2gUKKfeYe0BSvPwVBdAUr9syMTxmEAMIxGTVGXxcs0QCVmTnSmzoUTAHDLMNy12ADUrbBWFr+lhs9FWtmhEpl2lJ2W4xtFXtcNGFVvHhqnUdbv8J6M1GXvw3RmpvJ2hOSlahUCjVexpVd60oKioUQ1qGvExR5ZvVe4HpubQ/WJRY4Ru6n8VRk12O/bfkzduzcHvg1pTENYb6Hy3O092k7shUrao8cK6Sk5UVa3rEAh3L5VaH/F4gvl5yJGoTmA88CYTPSFQJ/KTQuhQbhNrL6i/ZrCI4sPM2XrimnwBNeQZaj8kVMX/QoZ1Qy4KgQBQD/l2U+SofDKZUUPSikbWUC7T62UE9tHmogfkwRLyILUADiMZkiBG94ZT2228iQk6K5NQXTZps0QN1XldS5HAYShqc3SjnzyuT953gkap+YHmor0PzOAMz29ikK+YcwY3d2U7uJUtcQ2vlc5w/I6ik6JjJZRpZXLvMFLs63HRcNqhRPo7jx/FClVSjRkvMxteqsyzR6QXJ595wEBGkrizK44RBVzms3/hZN6pxLi9utamB7EReX6akmu30gP43eNxp3R5lfbYWTpRjgdRO8Pr7Cy7TA7HxAlttI2y0bMS/v0Sf7iMIk6VAkBDuzdJL/UvaQL8NRGsel1FBurm62dN08vOJKy6iSQr4a4aKzMDLHi7OCDpfOTe0dVy4aZiwAzgljNsKQm12mEmo5euhiPhh90zRFO4Z9PObnFT/7sZAXNqYkoOI4XEc/EQ7Xqifr2aSYyNzrGe8k8UYgPLJL6eLG+cmbkBAXv/dUM9lIiiIVeANTN7dQ/LFmVvul3yCX09WlQpmQzLr+ExTnrjLPZplMlM1iP4QjL07/lt9up1lhv+28FBLFW6OhFVYp18dWSu6iiHU+JKa88eQVOZ4OXIfKDcOt0Udp6B7vP9EixI1gi2sykcutFD7nldMePD3jmO7io1vpTFyFwWllgwdG5G9DAdXECWlnIheM72GE/D9wEX4bu4O3q7KIn7BnrGkVn+hz2ugsgpoUp4ZcNkt5X6Uor31UqSxl2nLfl6XyRXgRERcslDtJ0TO9BpgHRs8s3jWRpT7KAjvyAc+Y0v4wXRSP8xwSnO2DDSWbd/VQ13GeFLE0tfig5ksG7jM/bHcQa/UjGuH4PTAU2Y4jVCyesqBoDwn6T58C+78/GFpFngAGt3yCP0cv53tuyjj4nIADV/Rd1R/b7ZTNPSX32kcv11bAvk2/Po1IUoGJO0HSLmSO0RjfXbodNu01+SfxKFkT/OSaBFo06KxYLLQbWKxqVpoYej9y6fzLUuXBwB0RKVMpRgFUQEv/N3FmPFIdf1pBWdhO3ZVNOWWgxBrJ6eeURbtOdsEYkzOLJwF84lPm7FYVxbDW1H2z/n0yY4oeiA11dnncKnAKKjYDY7Au7VS73QleXVtbjMVtgYxwX50GhDik5DULxQj1pH0Cki8huHgP0nugueeSLXtrKQ/2SAKVBWUwo3C8TpL+fhIHNCyaEUsKlF/kkJ3aYl+FMzBt2lNKkAVQbAV/f10Xrew7Xq6q5ZuSvh5uyazypoadZApE5SBNcD7v0TzcZFraQDDCdwM7L7hp0Fhs7CzrVfsLK0w58s2xHDDN3uHoCqEsbxJyDiQW74H94YN/4vT/u/Uin0iH1CjGNUJCbsECwpNpgZrjr/6s7zARNEE+itv7u2uX/UEcweJyxv4LP901CTVy0jjqlj6OfVwjDos5CinJgPUhZDYXfBUR3z/D2UXjwaBEV7WjEGAYwg2TttPWwwfqXASoFYXRKT63QxLKy2jfBNUPyrC1NgJBa3lFMtgudTU7sKeuJzRJ4H6eGRN/z3epdsB558EMGfJAebx757Lu9bIP4qq61wFbzhR5AnLQ9ouf5NR/88EeXTMIb/O8oJwy+rIv1IufdrZR2vLJrcCvUi4kExJK/OdeU1iG7URBQflnClEYBo0N8CQ/vSFuJjnRFeayK3LTV9p+nZxlOOkiwDOrDVG3Y8Yf4A251pqyLLPg+dcQOBzzISbnvUk6PJ9stFXu2HrXfk0Ev4JKKmmwfk+OK/LjqkRI/u5gahPYhFj8U5sNzTObVXk9KDak/HZbDf7d1+3oObrKcz1zMv8LX4aXTAhr/psL/Qiabc80KO41khi/mzz/E21PY9zkAZxM+auQjziD64jPnR5YoMnrq8hpXtbSsLLyofTj/ng/8g0CHzDIdCYFdNWW8oGtDRLouAAADZokMY6BbZMVzz32+mc5D1+D40I4fHJIJvf913XyePw/48e7KYlv4HQfOhhDmGcYO1o376UrX4+oIxsdhorhEHnPJJla+1dxr/gOm7Y0nzxrbvw8cAFWYor7QyFonwRpKLs/m/M3CfB1jeUA+jgasQxY398tu8l9NwsHl/4zaVRPgYCr+ra2WnBJYDzskOuJQI97xaxx+yS42yPMFl6TkuU+xONHsBgpLHRvzxs+2aHhaOc78KYdcqiEUrimGdawhrJ/HnYmVH+IGv7scd9mCqkbIQ+J7gtHBwHRnluCLJq97uz5hUOqgMsYuI66tlAl/KTR7RJ4BPTD0mkpH6IlBcvtVG/CVjkUvO5RDkCzpbZNUp3IEQsf6mPiSw9ynaomfUjg6mUlPJsLjBKJ+kRLh916QO+t3JnNsJTEX/IPNi3Xypuv4wLCzhHCxV+9wDiC04t1wE2c/Kw6AZqZf/xD5i6GT4aGU+c9pIyLGUVJDtBmou1IHL2f16XaoAWfduRmAE9p/qtNFf0fS9AHOwn9Paa84ejCwjj2H7Qg+30AFA5AhKkWxyjKS/thMtDT8xBaGYkPa8slA5m12cwZnCeHvWPbepx7jRirtYDlLKz9kArOS/3bwn45Z0qacAvuACreiWX26ld1W3BRC/rjAGwG7C9irKToLxnOozuEJVSVQa7/06CdIYtpNHosk9PLxAdTqHiSNwWAfySuTy9HNsyjNNgY1+Z7LTMFdzWxuMmTg36vn1c1bUdZoR9hPaOj1u+kVA9v42Ov5qyTWIMjSdVjmCo9eHeyoZPJDMqX50eTF+sXchTf2jNDbnsbFt0C1MDe+ALcSMjkTu53jTE3wsuzBBwOY26PT/O8dbSWLwPXcEbfhkle/stQFaK1nj+YfQxhYr/tOwwN7/f2pP16LilxF/2LuIOy0rmBoY72jDi0hWGOEE6NJy7wBnpYNy/vSbTv+K1PTPSIya3BumBsMlUdIJ9MkxkUxECzLqt6+Al9yIicFfs2cM5gQots9tgXkicH2Dw11TQPCukUTgn1eFuvXBKfCyKKCrozUhqb3ZYAvmshBfEnD5vE+cAyIACPlf+IOa86F/6y9leKR+YD11Y6uJrTjF2n45l7IVKrxPx2aNreOiHsp43gI6e/PlOh6CZGps0Ip/SQC6Ih0UZ1vilv9fVCZnsqrtzlb/WSyT1cimx9FpeSPJQLxpj0dWAcOpEiiax7M9H7MI7dV+h5Ou/TFTHHhRo72gSvCN7LWfy9UZ1jYYzBAM3MehoraPOAVSRLRrDJrnbaZgNwxsanzN//gLJeXyXmc3kRyFy7OaQBZPjrsd9nx1//bPadg0VTdj0VFeC4cd+Fvqh4UOiLflXhRM+3AFZzMqQ/8gM+D0N/rRj0xGw58d/mnHNN/qIQm3T/dUnN277T2byi9AOGHAAW/82fl9L5HbZNp9Ml0WzdJHPyJ/d23OKydZNYLkwnG3e3WmUYKamAI1xpj30tURDZNXbN/XxOWEwrD00fsrFubvG79p9mIkpaWWPTj1hetstGCBFuyTE1aARro5f8TvQ/K/8+TFrqXKn2taRogc47GVectZWQ/hlvknyR2EMUmjJ90ZUzmiDiad3OedvwHIfx89fuMdmZyOD+vFbRSEaPZs6eYEzkf4LP1YYPFp4hLegpfEdjCLBSGzcVHI5qxgWzcoqnYxvWIjgxtmOFA8HmcDkeFz0QE+CL56WOLybDUEihiPVzY5cbeX4bVT4T4mJHxH1749KcXIiODaFml8xrZt+NgjeETaxAo6sAoJUDZEiyM5VRA48mXf0S2siEDAuLJ88+ALfkG/I43xBVP66WXHFdaEMg2OaAAY2+MbGKaylyCmdXYENojMA/I9A0o/iFEXE9LzrnkPBewrxelTR5N31YDhSAjJJZ7BGBiXrzrJ8Bqd7z1Jmz3jr5Y/V/MOazQQnrxjNzT7QT/6nAXgGEylJNPsKeEq3g7LR7wvzHCTexhiCI9UwW8nPE3IBmNNM898dbiJdaJUfKqBQheyFhC/P785nb4JAjz6Dx1norNrxgdIujPuNPtcbsvLHemC7hfKCuTtHgSW12hz9TCnj52VHjasOFfX01TLAmhS8ubT8mjEOWKdMeLxHVgnZ1TaNVfa3USrwRw56szcl0WQXfF1XDktN5MnT1AGP6tHmEMj2VcvpBtds9bgAyvH/Fhsmu12xucfkBdiy8d8ZryOt8XbNEhmfYEPdfS71xMGWByKny5w+nX1mJka7UVYiIj8H5K6bHzIQzM84sLK2xSBbFi/StYMBcJW+7OX4t8zo29kZS9ISJRECSO7gQ8gbXXAV6j2TTA54OiiLqdYPCLc1kmhRHsXAFZemJBW8Qd9QO15vVpC63WVygvjHFPXjqQpVRAUTlxRsNAyCSPKzvd31NzdqPcEBSe+BLprfgIFEUoJrjR6dAJKG3t1IBmCYuYIkxts7D4OUAenmawJ4SaOf0PdCyqMiXQXClUXmY/8RIFRz33VFcD4CnI6jwejeD9qNegpuW1cF8RrYxM3ckTKKXjje82VHeXM9+tjCNNNazaeanOYn6PGrbWT0NNYaEvR4HgHJOBkz7qTs4ULJSGdqLZAPibqAJBDDxuqs0R01lZknWgnNdwmZQjFdVN7PMAIJkDWjSqmnJIz95iRnogcFlIHLrtNnw303kqdXmx3k684E0QYg9MUAJqMu23G9E80hqtdjCx2qbsUejMeoJz7LQhJVHlT8p7ayoMp/OTO5BiJtZbUfimHgGRwrQ+LjzKDeF6CJSoKu/GN+F0qWgZLA+xChaWu8EsEL5LJB2ID1k0Z2FIeSSWGW5S/dabii5drPr/yWfJRCzVjzMH9tx2Sz0ZqDqS3N1nv7bsmAG7TwIU5XD3fWJbsOvtPh/CKcmNEudV9sO62JlqvxIGKpyM1WGaBlN1XxyHKkT9YUUNyN1eoMnXpeT0TwiCUfZzbS7Qa82jyUKhcexL2rj8E3m7eU2M8oQuioCsdYz0+UEJ2eqwGbrBPSWQdTS7hRakBqzgQ8pEvD5mPIbcPXsKlGL4sJYrrS6RFJQ7is5Yt5jc9WAnyqkOptTG74Gl2wQAlzT/RIabqOazCF5GITiEKdx35NujzjAQsPCLzbU9m/V7nZ1/FJLbKpH6iqDG9t+ZJvBBuL7jLe53EoyUCQfDHtSf1twN2jM8X9FVbgEb57Bapk+YWRyjzsaKYAHqehVVuWGSJc+YQYAk02Mp0MqIGHxBCZXfvoE+u2GNV37fDKO+aOM9ztEWcQyhzFYGX2N95bmwpzv/u/FbQQfRom/CfTtAnbf7zGjsXZghk8ZRnNTXugr4k9gpN/2jgK58HO5ldof+/v95TESnbLQnrOmrzGVlQOjjEZTbTbUjVkznGMAavj5x8QpSdiOPzjEaUtwsEqQ1cmsa/A2rWQ5ffKCJflHqc9pQHZG/jBw4nVgUVteIqHz0lIjWjopTG1Ay2bHyxjzujEfzgkrItUAPTqfFfvlpqaB53VgfBs8/HD64nMqCkgaoPr3Mf/1u42wXNjaoeR4O9FGMdQcj9xKbrHncEYiu2nWvSYLrKqC+Wb/ix/EyW/Skx4jr26keqkAWbO4AiVimmQiigcJk84uqNeXnZ5GgcPzfrVgk5dtoQODFuLg2DWER46WlYlkza7ozNLbutoNFBrOsVm6oIQ0fwBUe4OJLAMq40xnxfPjMiphTRsm22VoP+MeNkfVb/0VvQFZQzpoJwGC+xwYNoiQTeSqQ1xoRVMHK4sjFTD2PBwphYFyHwh9OHa+VC1KI9sJzpfMsplFm4K+WR5yGvLOQwj30m5qfgS4EvOLGPSGuKNGWmBOTRJIdBuwqvQ6oI8muiW4cJ4Os9WInHUjRBl6iSJgg2pmRKarjZ6swNlIjomAI0TTyjiwgUdTAtycCEi4wN4lo+4Y7McPvACKgUQ2jIeBd3BcwCzocjI5jiMh0r6e/hi0bof9HVtZhdbYZjsDCcuAb51uT8ufVGIdmUPZINn5BhXA/6xwB+7bl6SUiss11xaf1l6fJfMbDUvBmwabwEep3ttc5ZnGkk6HN2D39XCCfz97DK+QxAWCgepxEP8SGCT87VdDvKMYYyRhw6nZnrC1Qr9Eq/UfxewTkSRvzLnnUtBDS//Aq4ycrUIpfH/6IBPLWOlBC8ZrmhOUGqw37INA/lvxoyZjvqpRWx2boK6tyRqeimNnxPCbHNjCXY+g7g/4Gov8w0yX9mpt/YlxnndS0swCpqVEEUNIWx0oK9ePO9CkbGoWqYHMJzsdepqvYl+rFexOdMUaOh+KcT9P2Eza1w7Ijwu28xDhNItkl0M/6ojT1aUfg+AXJHMfCwxO2E0dTMxOQ32UApiRiTWXQHPxQ/fLEGOKnpoITliAQGoSsrwnx/sIDuCnEunS5OLim7J2J5NgSrlS6f9xZfo2HE1kLtqW7U1a+WC3wx7FURWOIZ9PHZEiotIkVMWx5e7lTbShcUO1wmRNXn5hA4FltaoLK13sb+50T1SmFZIbZQXjbR+IKaXUDaSHGHqgiS911ZMp9mrJyI+AEA2GhXDFF1g3pK9JQ0fu09u5tZVqFzQNJP3i/vrHmROHMtOxZjqCDLHhO2/uUwcrDEJwY48ULE9Nv1zz/DtYJLewwE1LpOFdo3XUUlb5Y3tGM7tS3yT8kHOvkLKi0b1c90az0iFC011Vf+XDhESORwHgNoSFaWg4X0633H+ejZMKI8DZNysoAbl96+e8In/M5xivNEfMGfSyoUXqlyQLYwLOJczhYI7S9NoMVWG+ub5+5ZW+zZTNgSEE/aJJwzRySzml/5wjJkg5JihQOSi3dxiwpVO6vVkjK765y66yEDK9QqJmsq7LIw7cFCBFv0kvIsOST/bvUlQ3AisczBZvJPzsBoZh/n4++tNFIEFYzsw0jXgZbNlf+H6USCPzxPBxl8A3fRe53B4zsG3EZic+5+UARK+8HV0w7y17B9ag+QhR9tyxhcbn90KnNeyEYB+E8iCQ+0xv/6na9wOr1nUijZIOU1nU2ga16EXeGbeD6hcDaE/CeIiY0qemo8zKan6bEGrrraJdCqF9zm5xkp8SHpgAfF+2VsAJT1yj+Ku9Iq5myzrEZhyDD8MYrMkQXvIeGlG0dJAZmyMiZ1vmDZ3ksHQ8C7g1nOti7ao2p1whHmV1aFD7Hpbo41KewoHlVNbtqqaVOHDkbtccn5X+R1EvwsR1ikBzV66FNQgv2/psVoFaUYUnBt3fkrjQVoOOTOo1dpMmZ/+7kTWZnLXQGYBiFxh017K58E1SycAsflTi+YsDYiR5UJ84a1LvmMD+n9o3BsYTIqdRVEBtxCF3Kix7/tznVDfc5SsbgrpiynVilCPEXG5sihPJlRGoYddCD3q/j7kSrvMwm7uWNRP8EmD5YkWfUh+jSeDercE91UWdUcvx4JS77Tt9OLD3gkV0BNACicrFP0E9DnXv5BO5AMclQNJD4ihHf+/XdwixR4gPWJkm8dcgqSHdATfht9l2qsDfHDC4MjoomRmD/6GElxEQVHsGQASk1fURjJYTaQImwbPyxVila8lTqOzqrd9Qt49ma1zv+B9HGedGPeb2MP5gGZMLov0CTTLM4mCVqPeZtv0BnL/xTIHN+LxliHCeo6noedwfdy6Nvg6pYeWNtAVhIJbyH2AYyTf9Cz23lpTLujx0C06FlrxHAZjRTzIpUdCw6KM9zXQP3yCYcnV7ckvVRMjOe5P3rIxEMKxU+adswQgxKcUzxshDyBUXJ1jIz2j6wwXJTzD3hVIWJWWzgzq9jQJ1KYJcBRmOpIhYK2OOyWA2+l/Dve0urXYg8eFnu5KMyksGg5cHBRsSI6L0q/SsPt7zkWrjt5OSIR85G5VXpEAWMRSlj7aTelmj2lVhZcky7vnt2m05EByeGgv22B8RioAlP2iqQ1/VyUpTdn7Ccq1F1eBJ3dFH96X4OFWkTm74BskNuNDdBnKdOccnaACXGJFFo+OAlkG5z7sumkd7KvTh8cjTE4UibRei46IWkEv/0bKbXZ1JHGzCEx3K5l/IZfSNxTbwj/H5GmDpIHK62vg1TH7iPE42PeDhhzl4y2htopUmcofzllfVqpXRdXYGHN1SX7zVmIyS7p4VkLpM3+lhI8YEuyqaTTQ9JTz8rrVO2AsgaxiOmRs8QXhNQlUfBHev6JWYafsG1K75k/2ybVFyycni/B6plHGjKFMPab53SSLKuiuRO0cC3jCExxClHIWEFc4NVvDsIGYdYe2tsFBueNhFnRssXApCqN3DWeDJ9bBWin/Z5QnnXXfJNG1kj7lSFTlOvpwN362ckEILTxi508EkFxcUOFH62U+H6vILJ2yFP/7uhPoSDPWiyEeXFg/f368VwPIFy6s4ykPvBdJQhhEOrYodbNZxRX6grOEeqdyn/d4I1KViMItQJQxOC5VHEC7kAnwPW5mL78EP3hL35Cphk3jFR31JffBBa3jOiguO0yIjs1EH7j7seIaAFCVdf89RTJf/IMwMnDh5//4FxMLITEwxGFwwc82qGGvKnUTmdCZcS6+H2Ye3ApAQWO2pKiyR5HXUCJTbPVanLMFjwDgTT9zRZ5jp3tP2flxwBcpe3t3rXuh9RIfFcU03qV+YLPabhOZQIvMBq91ztLF/nFtpzsHYqOq8f7ymwtGy8d4vKjNlZ4Bcw2WjGdp7f3v5k0guSEVcT2jP0Xmz6ngmpLfEQeff7JEO7y0lDCoBNvJkR47oGvpAQ0XvvMfXDaIwEQJFjoMJ2rTzXujCUDMyGO8FhBIHr+oAglv4Q/s2d8T+C2uNNiRiZuVza5H7hlOA0ma8hA7q2JSqX719s90tXaoFHeYJhcuICp3U7h0yQgp9GgezwbGOmAjpoH7p5pax8h1p09S5LD37ZgJEze7z6nW8aSCM0KmLkOlOLhrbGkpFR3+E7LZ3xqMEoR6oOk2X2aDWwU/HFLqjAQaEJViYfB6AZzCQ6dEWNWYJ7PVLMpDx8LcIfoGx/w1IOWDet4M7UhfWSLzq+8etVSzQ4PZs9RdP12UjaH6mDWcI4y4Io+37Ey+DFY9T9q/N1x35zysxVoH6eHfhNxkqIEQO/6dnAIWr/EmgduV3iOz1YQRsaCZazsdGDrbx34RI9M6tWTYcrVQgVr/WHtKoX8NqyrE+EegbY9Q9LkpyT473rKT0IqtjwzRhCSfqePdRsRNjGrXLfUr5qYgaXEA5cVd+yenXK2rDB7Z7ddhXO+M0+QE/dDnWXFyWpFejEDyc0HewZYf+cPTxfcUtlxw3+CEogVtHRk4C3TS8G8tGL4JvXskYlJb4c3MKPhnyvECYoWpQnlDRohxGPhlkvo3Pn04Fj+eFVtIzIDH0lDH5VjY7tVC9EQ7nNbm/PkZpjD/SBeFin8cUm/tKDY+KdSRpIVlDirooW9hZPLmK56yliCRY6cR/nWGxPTrAuF9o6fz1THYQYiCALHQR24KMHfrNz76qvbYX0JJET6dx66LviumY1L55LGOApiSxENhiCB0SYads1sdSqnnB3zAwXLGDhaaYwgR8QaEbGwHJwsJZX2SMqIETxtSTnwDgfTEbKQs+w/jsad6t0ZmUlYUuwePGCCRK/rREEEdo2aheyRmxioP4eYvQttIgK0LRT9hpewAE5XDp7WsBHQCgk2G0GVgp2SIwvWAu05OFMnq/GfBSleM2ySjoPLLL+LQ531dyQxpPdrKmCI0Mzs/6Nr0QndgIym9Iscgez/C9zJO37vDB+YFmUvEg8uuhBbzpmxrSIFfDTkOgYEU5Nnsb0NYg7wwvaQ06rnI9nftgLz5n2LIg2K7V/3z8wVA/zzsWc5ltSKNhTvITpr5DpVfXsZ7x51hWheNUNZ48m/slc2HfRWJa336CUERzkl/GmPY3t3OG4f/mTBgaid1KC0d6HG4QUdHs7HhToW4XBCENscj0Q96aq2RB7uHmd2OMOPq4J9RymN86u/gU1wIL0Qa94bdzyfm1F23EvELktAlmmVz0WisdeRY49AdAL/QuprackWXXk6Go7WHaOiQLRmBn0yb3LsiAMY4+6OX1Biw4vCtv6N/iU19Og9Ia0IdK6pyqkBz1CSTN6e2+x2/Xe8VY7LVILNbaMNK5Xe88u7hk5I1hHwmKLRTIZ9T9nFhAkGQroWM6a4I/k3II0AFrzvapiTlzgq8T8fUPaG/Ur55PMaKxnP4CLvO4q3e8Tomxx0haTYtC7cd8vYmeq0sXjooTIwyzEX1tAjtPkHWAxlnySgGoAVIApAoQLLZfiWuQ2h6Az+8z/aBZmKqo3RQKHVNa5jn7fojFI3e+ZCW5cZ6qJB8BoGDouyHDBDQLIXetDm6SCBZSYXrGlk3b/ZQIza5F4TOR6cAq0KwHj+ctqoimJPaH1nOg5mDFGsVu8yaq3n1nKcLrGQFuJ60FAyyiZzMC85wQTzkD0JYMkwt4ISdJv2TCUXLd6WkaGa9IvOrh8ti2KEWeFyY/vyB+dEC6Xz1dkBXUg4nkR75/Dw31Cjz1VxshksKOsL2modp2FLVPT6zD0I76zoVBq6mSMJfcKgCBYPfLqAhz/PaPTRlmgP/oUnyvNQYZVaEQcXdP+skPe7TWGYgg7/HWO6U9SbeYHpS5KgKWE6gZaWCFIFsuDlX2S3ZnSSTF45RfsgXDQTj6gHwUDgDBpQ5J5SEU0Rf51js0c9E6XXD+/Miqy2NINXNZab8hiukfQ8qWJC9Q3dP+gsQC+WJWG9fTqpRJ6acNajCnbixwct1MFY2dTjG19jaCW42d8KpHyr8nYGneiocnySI/DB38UYxDurLO5xKNin4a3nHpUIGWq1Z+A7eCJnMPGbkx352fQ6H0g/2PYQ36cDXL5pV4/k3ALLIJDhqNpG+9q+kJHfZAMs/1mfZCBAPQU9K0KzxenAbigFRoy6kD8AOY1ZzrS2qXhvz+nbmGEsR4nZJs9clKmA0tiSR6BdaLSvQfAFimzfERF7Ydz+CJJxWMzalLUt73mMCHfStfvee5K5dn+JfgYEEEfOpz9SDug0iVissWlClweffCXkMEHQUcTVl9XPW8PkBKxab6sopFuzjdZX202Zy33fMNXzsPPsgHKwRxej8P+mD9Z/Mk2evvGqhMgfZvB4ilMvfDfE5DZwGOmW7j/oYuOEA07+WAEJbUgsFOA3zkPYrxHXHT1yYz2b2uwOXroIfg0YZQu5KLZYpLYS/G7leJ/XW7KLULVRarcxgjyt/i5Fx89X/qV8GPMZFC65m2rgfBcZTfiAdNaVRINmHGFb01pHz78V4Y/266+f+s1w/sLluBXjIvF5JqFlUpCuBu8tww8T+3qGp6CWU5roogbeXpJYQ+U9Gm+n889ecWEdEoJHGlbOT0khQ5gO6XkEDxoxdS/7cwnzuKQ19bT1nB0ZgFM4PksnwDLYyMKRHiyCIRcbC0NLLRY+eeC2TWJYqPu9235Sk2jPEAu9Z5AqDmBxYiQukCqR/x+l5+B9RedvPPNaYiq36gDZyG21qKgwtKoPY/ojnJa1nQ+0aiKwJqXmD+RwMjVfdlkhYtTBsXJqY5shNA6m2csZz4eRFJLICfIkH02B+AFNMl1UQzKDtQyo3Do7H1al6A2w+aHH+ZH/QGpy7JRqv66OJKYzB5UVqR4q2hTzhNlGY2g9t7x0qgUcR+Ix4fdycV6xozWdbvcSb7Rrt+L4Q6NNAKr6DpmEX6nUaepLC5T0AMkRATnG/MHeBhTolQTdYrwPqtPbqnhcqZ4gIw43hoTAY6Q938PueMyko8xv077nYLobCKM8RkMGzUhQNDroZDzVs9ui6af5kDlBL2p3zfGaxx0NNx5C82/ELXuPBBfO/YOx7oWc4kozSlWTVN9tVyc6weIXeYDuFtrVzhydbW/nI62fCd1RgVYjghtBwKn/32LjoE4A/JPkgxQWQxIsCCUxi+RrTPBKJFZLvIHXyfY56hrNxz9CFGgrJG7T/zwSRbjInlvLaHKjJue3V3925wHVV/HuRHbGMP9Cno910VRKB/jZLqCv+9bMyUbYFJ2ZKQgpf8xBNVQ7/isYmYLMQmuFw2BvYTMqymOkWQB+AmJVJAb8lp5sk/pLCTwuYXDqBRGZyTxn9+BOADbVLqdiBJPrvS4PpHud0E/Zj0NSuHxo2KJKZJt/SPUqLdZ7VxC+IVDLTAv5dNNV0It7Ltp/YvyJ1bD+AsNmtyOnSjQyjbHqEMuMbG1V+3ROVYLTukba7WVa7RAwXVFATuo5jMyiM6d24LCEEEgDN1p1nX6+cLxjAgEWwbfHU7S6fpwKmO6S6vweJy0OIVEXBdX3QrytPRBjv6iI/iEE+Mr2hdo8zYy+1QuDGWGnImDqhHgB8VN4MiAqKGOgi/5I0YzSMme2ND3wk5JnNgVW7xNFkG+m2+gTbNKPpjsiBbU3dCjHAju491xnxh9Xev8Cz0isDCtZhbBXLrYiEIzaTlpH4llgWMReqrEH17xYX0ACHLsa60YAhQLrilovM4erQD6UTOSdLJpEjhRIYp+u1YCqTY5SsTggpMFSFdkJsPCbBIVVzLIqQgi2w2MyIjZTTBk5Ok9SZfGgEaEp2A8nIBwjcZqJTIzn8rMYOWtZ1VVMjMZLuQY8wsnW7uS+S8okNVLppSKOaE4e2EpACIrWVIjy/BFsE2uYEYKZHNXurYV0yWuzJGGSOiCAHna8j446s9Hv36v6CUVQhlBshoZJQPMJrI9Vhni1Ad7TUDEGIbdhYGhm0pREXkG58GbU9EciDehD8FS4IfJg10cbwQEkIODE0FwOMP2QSaWnnYLhwuAZ3rWxFwHfMQKLpkcMCwVgd+g73yTRtULpZR4ZuX3Gjs2WRcn0A6uT36SZP7T0sxWzsT1DE1i9NOWZ/qM5V90CuFVvWPzUkUpoi/diTvG1dZ4s8z+aztudiZ0X9i/gh1scHmsKvWziIXlSnM9b8t2AW86iS+P46A7zKpDWwNhGYzPad38ptzzjMIXEmcotQ8r2D1sYuZ1ip+r1cbuNZh+XOHfmPWEhMFg9BhPpOLfxX/PnoQcOnyqAis10ocWRed7ApDtlu2R25VTZF8VzZ4BQRDc1Ou/N7vv8VU9oIyukEQW1AnB8QiRMvZkVazukqerQSee4Da85mPYQSok8tczjJUNHV7BCvj99Ky8PEgRizULw1XMxBlqHfcFwBs3zepDWUKRY9NfVlbn1bUe8y1seJZhqpvCsXc1NIvxytLoGBleb6MQsqLBarVorLREk8I8NAr/AMoMoiENYtzD8M2H0ERBA+oxz2wF47/djXjw1qNnVQ7jEHgvGHbKaBwI6WyQsTvEJB1u2o+SbZ05IXKNSTD+8mYxFo3R8FLbJ8K1dbkh6yZ+2Ya5Cuh3Tpla0DpV9G+0ZbgOQ1SD3Xw+Aa7PBMZfgyeyhiw7zLLY1JAzRs1nkVFgo1IIJReeD1qpykzfuFnb3KtOVTgkQYmgIDZgmcyMrGgini/XTKrMj+3xhxsp39yVYrcmwnAWmsanTLiOdi/x8TNw8TdIubG2u6r1kz+tY5iTwDBZmRNEE2lW5U1khh+0/ox8zIs2B/W3meuWOjJUA7zIPKjOnqJY5eZJmKpBnTvrjhgyBx0JljTgZNRerBTrW5cdIknGWAfQwjEVi6m90t/V/ThJytze9HRmC86xpqIEEd3D7IFklq/8s5wgs6wmu1mNK2n9ujbJWc2DA8RwTp9ovx+J4vNWA5uqn0iMDyYGonvlbTTM9ud/I+sCujmd9pbu3frTNCvvDwSXjSv7bWymjOSraYEjWne1EcB0oPjXSxfTQIuuE06dkk4gntK4Chxq0/K4LJY9abiw0B5VkPDSjFbuUxXdTNcko7zfML4pwZMgw3GHFOyAteKkBJxWfvkwOVbkPV329UNkln9YUlX7EfWxADDLQjqfaPiOdWPRX54b6VGjehXcgPXXrogC7b5lAPM4QiykLmM0OS9r4KcnX28qWAS/bSrwDw84HAXfO9EPb0Ed81JMRAfHXO6VGaxanxyPaDDoE37474sXiVKQSdNt/bi4xFHam47hiyh/bZAjHBb8nO5VZ9B6vBqggBKK9hfWRhdluaeKxSWfCrZRTVrf9TELR5ttb38jYBKH82VXLJy0g5JhB/xbNJWV4LBwNuWerXACAK7onzmOfX8+g2vwN45kleOdFsmEzmTwBEeeikPBs1fjHQUGs6wHaktX7ggoITXXTV8b3GFOOtEqwOUSCsYaVTYUO5kFfUtqkcXTOo6arExyenzP3jr40j7CyjVKN8vl5/+tRUw3gdTcDTp1D93SIaaQTN8hcq4brSuGeLqYfX5GNJX1XoC1b8iLQTubm1jS+6xKs35RTW3TNpuxPbq/+CgwRrKdUvmFwS2PSlF1dySpDJ2wcNxCZ/zHkokn+gIHZhpnZHSpBYs/nB/AXJea/oGH+CIYv+hqmJxowQEZEbmn+7hYDi3U3oBHJU1HJWk+sEOzhbYinWaUGJBaxggtMmC9Fy1mGJZtXzTH4oG4W6KpeWKZMbbDpMGcDfUWu0L4wUU2JCvOGI5clICy66acX2lilWBzdU5r12SnwmHvppHLDGKHodRRE+pyJkzo1HCrwJVG1rcOsl9oX31MeYimmdnOwzy3Q7xsoKWMxOZn5Okic1x9OT38lrOqDJkUNsECUM2PscGg+mq/aNRJS4x+dsREx21B8WZdQ5vl9Jqe67O7aZH4vGo+GMMLbj82FITLDcvwqkQkNKz9bivhDkzxPZbl+eTflazxJFABqGAkXs7VOdkhKGfLKXWBFDDKC27f9xukDkuWBwi3hEgsgyVMMklAEkU/WnlH10EvmI6M1KTqFFmciCI4BfiqKgx6gEOeZs1UP1qmoT2orxezCqnWoqNmQ8YpvtGwGwNwhW7jDWTkiqeML7gyp+6SUVJcE1z0WbTTMPgrhKuuxC64Mxkx9WoHBLMCs32nXKOr9Sk2gM80le7Bu663+fBss22PwR/A7VP+aWg46FBCt9OtJEaEszOCg/myyF0+FEHfjh2EEcFymNPvNXkEk1sbNNuGAFJQJSnFdcnKU593VF6nrVDcTOzFmM+WU0QVTNxORbhpSXQC8Dz99vIm4GCQ9exZyiGo7zMOOtrjzD7TVfl6+kboaARd6NlD8XHtRgkJKzSobpcgSsNxbcK2Pm0rcLef3Qi+FobPsYzFXYC6pZUW76617pJeeE2NEH7Plh7NQwUQRO0jXgAxJAuXW2MxmpCkJXp/1Kknf4zVyK0W60b3Hn6q8pBfLik0XWGowUxKB+PYE+uwTriJhViGHJ9Ql/lzxoP35FO/iaQLrAr2ltdcmYHLnXlFJXnWsUAu2X2ymH4gIeH2/WfcfjIAI95pNTExDelCmYdZ8YHQKXuviZnrmqsK9aCVA1KAquiJRosiXmQzbaVbMZqROX/oWnEgkG0ITL/VDLNVgCz2HzMyxMKKJHCc1SkVOsGmOb8KdiI7VwC8A8YXkzvrhyE5HyAEIbjcLLY5JQQIuwQnTk0UxJbI5pW69KmfW3NQbPuyKnduTJbmM0Ifq4tzv49TTYnmF8Yidc2iqUvYLwh3GR2Q7wSWP0OZkXggfsxI+5gczMyr4Lgj3tyLQY6PDv3YR/B63959ULgR1sZCSqGP5WXxyJD37knDWE67aPoAdsi9ve5qCs+ayrmu75vREGTqyuIxtMgFqUDjCrlYv2tux8YvuWeXZvPYTtsIn2Hh7sPewTOJJ0T9MgsCrocESabYmqZmCt2A37eaweojXPdCwOivMzWd0cMBXd9z3ldkohObXDWI2k9BizqCzdLVAgWb9xhsv7P8+ZJ8+pw0CQLJOeKMSHVnUENY+mj77q24N86nK23dAPVa28YeB4wB+q14M7Cn0pguRUcDeO8IuEpCNIqlMst2D8U2AvyLEOuw6JMJQSnHAkqHQMvHnfcwAqNoQO6dREjGFaRzcxT1itl+1WrWt7WI+/QYc+mkTxjArPMuQELYkrJZRhFm28BaZEKbzKu8LLOBSYvvdjYOeLHiVUJEMRX+rLIhxLCDmBWvkHREHhrbSC2xHXrCJryZnGSfP+bWLjBu1R8o8GFjMf0bZQzOWqV369OCMEjYhVt2mmk3RBBaLWdcYLFqcySska/4K6yaYO4HBCm+CfW6FkYuyMyOXaelDYv2Sd0CydHO71x7ttaedhnngi1vC785XwrqtjRjniaTn/dflXnAPpkHwZU1hIcf2MmNRihSFhRePm0Drz3yh1N6NsVh11GVK5uxXlXLe1b2k0jI1Vdoirwj0xdf3xmfN+mdMjioxN3VlOAKrtAlVRkmOet765s9Q6z8j89+hKQ0XmTLSVI6kZh+HbQiFurB85+HAbn50y9qN8VCXrYZ2q4a4L1A7mcIeywToTgp9/RntR7PlTlknYGuFAICFWlSiIKHhFlRmKRJRtd6I1zqlA5bvVE46D0RhcBr9gczSe9U15f4ss9DpQseGfrHzuKt1/TWXKQipf4ASMNNDMc6kDyecMbPNt/6KU3TLYeFhVnjPV5Hi5SoeKV7cmFmmBTuOr7aKLZU23NAOEGDk9sxjXTGPEO9y3IuLqYTEvUtmdE78PpB1f3TYfnH0UjaxlpGO3nXZWO41zH8H8CbemZ/UK/hWqHBysVX2zjproDLnbvY/8zHYf/q+4+7ML8Iip7UdgrzIipG+EMcfYsm4WGuoLPRjHmALr5oOcqVdFABrzrqBQ4wixF+3Y7Cmv5aavbB5W6Qqa7FjqF2L0B8s1c3AeNWRNG4JOg08n4qmGHdD+67CI59CnhbY6b6BpjroAihDiRHBRJdwuV2lmgeR/oqk3ugDHeoqtIugAEt982VwSgpojRf/u63toSQXViVV2J1i83Fv7RF5UnSNTzmDpW1EXTh1V7ckdlF73etJPdbjDgdNMowM7JIvNjk2LZgtbx5Wxl3NWzxkGHtAR9XMWq3+Or44NKjy5AGbC8GhCjFebjKLcHc2ONVQn++azF8wmtZEY5U4BydTiilpWW0LUoTH08OUNyXYRatBMTRe5adFVYC0BB7OScDngD/5gRm3I5RDZJDtBlso4/75ZPPFSpH7I9Lyp0kbw5ffhLei8jJshKfMbmzq92pr5TqR9eJW+ch8rua7O2fFaPBXqseTZ5ZXc74Uge3NpoKDuN+LZw/4DupHEpsDwNJhswCXI9oSiTOG9DWaG8XXcdct+E+R4QzYaw5LSpSakExs6aXaXSAixR8DNMLYFcvnxXdmFg0z/ZhYoCx7aQs2QKNnvJfsrWMeccnAg60vM1n2yUlufQAV3OFSufO9q6VqpdxZRJ/i4d9RBZjuDBHv0Aha1PKVABSc7tCL2bCiO+Dcdat+tHsnaQE7mMjW/TJ0WhOO7umNrgGQ9muCkPn7JHy4jvJxQgN3EyUJmdP2My6fPmjCD8xqXJb6mGtdRagMbE9Sg6IXhfHTFdxNe7yohGsU142cPzgy2k2MjfWtk6LY8KSob9xmUGmbXPbVOmJVCJxG43+TJb+Y7pBDw9mTn5lqrZnPPxZ3+HYZPHpt4RG+B58uy4pNgYhc+PPIEK0BTvImzMKtS75lnI2vn/Ac6Md005ZmtmyhafsRonGWXQyGNXq+xZgiuLuFPVMS0ObEYRrlxzPBYF1z317BIZjroF7LZiGbXq7TNaWDn6mUG6YJRFNk6l4Jf+LvDK7rmYsfC/mvzv/WB4d+NqJY0OfvwCGO6KFR7qTVGVE/Cyu2ULxZTDaso7aiT/seWP+Mm+m/P7NzQ/KAiKFJAVJ9Blt0hQrH6aDTOMrni1LbrVMMfJ39eTuBtmkZ4GAw/2oEuWP1Rh0/co/SY1AWEyLNnJMjFJlwqD3TS8934GSsvn1Mg/nVYX+sb5ijBntkBQG81jR8cMenUz8Pb8S0zYCtgkBKDKwgaEQNameAvOD8+Yvwa/8JLG0jGlQ0icEoEte9bfRhxHDDHeeI2eOZ941HVze/TqvUXW/jzKEnfC99fk1KBcEI3/b6c8oqcNcUa0YfHXqSMOUt06ejMPhzi6fvJ3aYGnZacm5qm++7AGjrUpGL2Jk+Ux1aoLiWvWsEtaWkuqbFAsG/xod4c7G+SQzz5bOmcHW84fEAh7Nzfjswwua6XF6eLJtZSWjdb0yxCvcbExDn1b4JMsHIA6oFUtBxCYkRMP+OWRu6gIrGDliIjoUhCMnu4gGJEIFfJFZYgHdEL9ZAGJq7sOklu2SEjOJ3LIpxin17H35W/amJOVBNVrcMVTpAzHw8rcSYuCbt4hjgzZWtQRgbWo29GmK6DUWraduR8f6zPs/3z6ufRcsqZumFdvM0jAb7e6v1meUF6KXvC7Apzfioc5o9AZiuUdaXEzCYfd5hOI4mCRGzFf0nxNf6LBrBD4qOsrin/9jWf6QI4HUVIeg+hsv+odAs9MqVGUzE8m3kS81Gs3F+JiCATdXRdg0sYk6SFnwrLaEg8np0O9HpVbBM3NHhw2nXlz80eOpiRPyzvh535xomb6UAzzMal7ISzu0YbHGj2b44YpY/wjj9lP5xEM0uIQ+v2qy1oc97r/wdHP2pVpONb2r8R/sCEBYtK7epYj1A9Y/6nT8V7FJbxdeUnlZ81zGit9cB2mdh/A6C9piVHcpWAOKx+4S8HRgEbgre5WjVYNF/8G5MNF7TAZDRk5336dj2psnKRA+9HkYHY7aCcHAMWjsJzIHGUsrjy3S0ab3Wjj8eY3fqi6dz0pGDXjmHDk8+OIfX3Rzpr001eBpvdHe243hpAeal5aYFvMsBDprpbevdt2FEpSm6JPFi8rBMgXlQTn8iXLbxaJAnBld3fI3vGYSKk46/fXRiikHPs3VlbRDvKYa/vJ//H/1O1YoUp9K2Y0IsaAyvn6ER/jY8Fd3FdpIFRRkrluu3pscD2d1AoGcl1ReW3XNb8M7Z6HncuwOOPY64Zp7wDDECYXi3yPQCMmS0GlvONqGvj35BXfg8094Ph6jfE/GniEdJDZYSYBkZBryyKv0H/P8GnL+aBtRJTTyu30EnN0xZv5d0LZfDlJlC7PFFcmTQBh5KXplZU+wqig7rZzUtcp+OTg7Y7LGAZmIeF23rod1bLJUYrPWVt8ft1/G/7lE2otnLi6h4tla4Sa6YQl2ys4UH6p8hszmfEEaren6vNdbHSnJ3p0/prDiYQp+2jLH9uETL61wBrw+1b3OWWtrW1HZcJDZxEyfqIkT8P9/pP3/QAgBGsjqL7QQoujpzgv795MXEgCoFQn28lURSWfr+YTu46m4lnfcwC8Y3cnI2THl+Wt9Xo9sz71kNgy3NT6lxH+WgkDvd/+Gbq/9vFoitZPBAmF+g3abyIu3+Ehh/enbKfVSy891mJlok1GliQSzZewQf83iivdHPcjyP/+O7c5mZO4/WTh97RqrJ3s3Oy0Cc4hiVBx6u3gPm79NC2ejv31g86o7iMaVoxmZqJsSChjrm+q09AYUX+aRfP8cS4wnhOfUslRtnZk3/o1DubxrzZlpRlD4YBWey3ZSa2aGPHD5LDovpE1IQpet+UDGgPJ3NGFLAtyG74PWjAus/gKLWNXzvJnm7YC2XcLkQ4BNQrDZVK+j9fJeDkJVzk5MkyJSVQdKbmePYB+tu00qR88fbz/Ivmlg3Z+Ii4ZmHSU/pTOOBvIenqKNZukqhy1hsRYRt/iINr2SyAk/AXo20b20Mi9fD4Q3hwYSJiEpRbUi8CO/mMC/FqsmMwZO17tKaTZaExbFgirZP0H7G+Eu7xsXv7oL88Z2JJW/og1ms/qwBAaTJqLUoKIiEA9dT2ZFrEmyDIIKcU9V1h/mdJB25P15K+/kZBc/X3S4gDU3SU5xZCqkn8PNU3PHRr3St6ZMJquvrm66ThVSrTTSDPJMpkgFaKmpu8Yf/ZoW2o2G29Sv1Q7D32wEkjoqscsetd8oo39XsMeBVwb6O+wZ/9IHNozGPmJA6g7MHJCd3EfrlQia0BdgXatYJuYS7vbRdWRd5egXnNz+aM/QAU9XM+arqrhfTxPqZSS55wwuysrTMvpm3wC9oH1h4zS+BboF65n4y6Ae1P1B53C8bfVP56659Is9rwhJAq3a1ij5eJIf9ECTk/gJrKukxvx0s+uJloIIAqbXTLg+9aLjcOow2S1JD+C095Z2iPC1/uLT1t+Qep9l1/Fo4h9t5MoEOmBXV6vBXzdNdasLZ/6Ln2/kBYVzDvR1bq22ZYA7/UJ/+n77WSnINDmCjgAP5HFICtkYthQTmMnWksexj9G5o113jDaD+cr9RaOIwCtFmolJh5OWF1FqBAho9NmBJNqqur1w/9VqU/czpz/pz/8u3H5UPUn8YqQ/N6bDrTn4/xKp4SILsIYhwysVJfgCuTHnEYfnUbQp/UxM9iAbwjjUE2pUaWrEMJGnROZDrsKbmH89uGHZMDqTbsO+P1kVvzBxdfzAPEacTyAIwHjHf8vrHnth+NWWyr2rrj8jekdNO8k7FxRIuUp7gWbVjb1x+gon8t/JUFlgeUkWctYi6hY47B+jGTkuezKQ5GRMnI+luPqgLHoSOv2M7EZ69cbLbBbHCDPGHAFb+fSh5gKbE+wiE2tGCokVOdAMtW5EnRph8ae1gFY/xn+2AwIbzefsrug8iRIV5fIJ7wG/BjUQjxlZWhzE/Msepzr6iQNRw9WP6LJu7ufPZCYNuiq66NjiN4poHBjRvfc/hs/UtYb3GmQD7BBzu4Vfrx3IRUyQ/jQM1TJH2mJvIhf6AL2crurgWMHJ17UKP4Mfgg+W0hQoqRNCamGSMVXYME1xfAO+r6vYHCYAbPubemZHcpCk7eJZcTAgJChYBVK2t2BvxSi67CXPbs0F2mIJYXnBsOA26qEpOR4xV6XpVawUlLMqXlLIQH/Q2xR35WzARvadepwpoy5dQDLKMx1xK+FxR+n+dcxlnJ/RNJcseaXpOydBZeEp5h0QBPLBfQDgdxAbwpiUzP7v9d1a2dOl6lyUteA0P7l45P3OhNHFnxz27BsSbFEsiLkmAFN7CjQJ67WL6dwFPFjsIWuaHXWTIJL4AAAAAAAPWdIhEgyKOE6AJ1E2RJeqMaOgz6zyWcYdTHnSvS5KaPD/82HVtVuehBrP+a9RUtN+4/WgUvaqHDGy68ckMskBzFzUlhxyyZtHosg/oryZZLM9mzSUmz9RvnAEaYmhp31rla35iQvi8j6s/LwFP3OrSbZVnFl2MN8j6EAAAAACG3ixVoiAB/pEZEDQXIh8aNXMmfalEswrP5OY5peTIc2he7tKfmpU7zu//DNnm5WJAHhNK2RoRMaro69ObQF5gH2S0D7f+JSMAPLN+NEXCV4/8xoJ7UsV3WG9Ca7F3D4RXvAQt40r6p2uhCZBRz3TP1NXWkqX0ZK4u1gHqefi1ea+C9glESITFrwlHRe7Ul+nuZ7FX8QT9kv0g6iUCB9fv9/Lvnn1hADPGii9JNUDUVnUxP0cv5dJ9+xw2HCwyHJCzB7JP6vmyyjCpgT70pjQOoJzW+djfP3zWh+GYASg/KT/ySt356X4vkR2X+uShx/zEeAwx8+D4AAAAAAAAAA==";
  const OVERVIEW_BRIEF = "오래된 가문이 대대로 관리해 온 반(半)치외법권 구도심. 뒷세계 조직·각성자·이종족이 얽힌 가운데, 진시아 입막음 사망 이후 정혜원 의원실 라인과 6번 수거 예정이 수면 위로 떠올랐다.";
  const ROSTER = [
  {
    "num": "#01",
    "section": "뒷골목의 야성과 광기",
    "id": "한소미",
    "name": "한소미",
    "asset": "한소미.wanted.1",
    "role": "상습 야간주거침입절도 · 특수절도",
    "tag": "201호 · 각성자 · 전속 배터리",
    "charge": "상습 야간주거침입절도 · 특수절도",
    "ability": "전류·충전",
    "comment": "방구석 절도범 출신인데 이능 하나 때문에 판이 커졌다. 손끝 스파크('피융~') 위주지만 훈련할수록 움직임이 달라질 타입. 0% 되면 심정지 위험, 혼자선 충전 불가."
  },
  {
    "num": "#02",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "윤채아",
    "name": "윤채아",
    "asset": "윤채아.wanted.1",
    "role": "특정경제범죄 사기 · 보이스피싱 · 공문서위조",
    "tag": "102호 세입자 · 각성자 · 치유",
    "charge": "특정경제범죄 사기 · 보이스피싱 · 공문서위조",
    "ability": "회복 (성교 매개 치유)",
    "comment": "사기·위조 전과자. 원룸 102호에 박혀 지내지만 정작 몸 고치는 재주는 진짜다. 살 맞대고 체액 섞어서 어혈·외상·병변을 급속으로 잡아준다."
  },
  {
    "num": "#03",
    "section": "뒷골목의 야성과 광기",
    "id": "백연서",
    "name": "백연서",
    "asset": "백연서.wanted.1",
    "role": "연쇄살인 · 계획살인 · 특수상해",
    "tag": "203호 파수꾼 · 비각성 초인",
    "charge": "연쇄살인 · 계획살인 · 특수상해",
    "ability": "살생 (올드원 영향 면역)",
    "comment": "제일 골치 아픈 규격 외. 올드원 속삭임조차 씹어버리고 오로지 자기 취향대로만 움직인다. 요즘 '6번 표본'에 꽂혀 203호에 눌러앉아 있음. 건들지 마라."
  },
  {
    "num": "#04",
    "section": "뒷골목의 야성과 광기",
    "id": "진시아",
    "name": "진시아",
    "asset": "진시아.wanted.1",
    "role": "청부살인 · 연쇄살인 · 사체유기",
    "tag": "사망 · 입막음 처단 완료",
    "charge": "청부살인 · 연쇄살인 · 사체유기",
    "ability": "암살 (전 각성자)",
    "comment": "내 심문 끝에 정혜원 의원실 라인을 불어버린 탓에 결국 지워졌다. 올드원 속삭임에 깊이 잠식됐던 위험 인물. 이 페이지는 기록 보존용으로만 남긴다."
  },
  {
    "num": "#05",
    "section": "권력과 거대 조직",
    "id": "신도연",
    "name": "신도연",
    "asset": "신도연.wanted.1",
    "role": "뇌물수수 · 수사기밀 유출 · 증거인멸",
    "tag": "강력반 경위 · 본인 기록",
    "charge": "뇌물수수 · 수사기밀 유출 · 증거인멸",
    "ability": "욕정 (쾌락 침식·자백 유도)",
    "comment": "내 수첩에 내 얘길 길게 쓸 필욘 없다. 진시아 심문 건으로 윗선 냄새를 너무 깊게 맡았다. 조심해서 움직여야 해."
  },
  {
    "num": "#06",
    "section": "권력과 거대 조직",
    "id": "정혜원",
    "name": "정혜원",
    "asset": "정혜원.wanted.1",
    "role": "거액 뇌물수수 · 직권남용 · 수사 무마",
    "tag": "핵심 배후 · 3선 국회의원",
    "charge": "거액 뇌물수수 · 직권남용 · 수사 무마",
    "ability": "가문 권력 · 유토피아 설계자",
    "comment": "진시아 입에서 이 사람 라인 이름이 튀어나온 직후 일이 터졌다. 구도심 자체를 대대로 관리해 온 가문의 핵심. 정면 충돌은 아직 무리."
  },
  {
    "num": "#07",
    "section": "뒷골목의 야성과 광기",
    "id": "도해인",
    "name": "도해인",
    "asset": "도해인.wanted.1",
    "role": "무면허 의료행위 · 불법 장기적출 · 장기매매",
    "tag": "무면허 의사 · 정혜원 수거 라인",
    "charge": "무면허 의료행위 · 불법 장기적출 · 장기매매",
    "ability": "간파 (약점 스캔 / 육체 개조)",
    "comment": "눈으로 훑기만 해도 몸속 병변과 시퍼런 기운까지 읽어낸다. 전투 중 메스로 자기 근육·힘줄을 잘라 붙여 괴력을 내는 미친 외과 의사."
  },
  {
    "num": "#08",
    "section": "권력과 거대 조직",
    "id": "카탸",
    "name": "카탸",
    "asset": "카탸.wanted.1",
    "role": "범죄단체조직 · 살인교사 · 자금세탁",
    "tag": "러시아 마피아 보스",
    "charge": "범죄단체조직 · 살인교사 · 자금세탁",
    "ability": "조직 통솔 · 항만 네트워크",
    "comment": "항만을 쥐고 있는 신디케이트 보스. 시끄러운 걸 질색하고 계산이 빠르다. 함부로 긁으면 화력이 몰려온다."
  },
  {
    "num": "#09",
    "section": "권력과 거대 조직",
    "id": "쿠로사와 료코",
    "name": "쿠로사와 료코",
    "asset": "쿠로사와 료코.wanted.1",
    "role": "범죄단체활동 · 살인 · 특수상해",
    "tag": "야쿠자 간부 · 행동대장",
    "charge": "범죄단체활동 · 살인 · 특수상해",
    "ability": "실전 격투 · 근접 무력",
    "comment": "본토에서 파견된 실전파. 말보다 주먹이 먼저 나가는 타입이고 근접 완력이 살벌하다."
  },
  {
    "num": "#10",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "금세라",
    "name": "금세라",
    "asset": "금세라.wanted.1",
    "role": "불법 도박장 개설 · 불법 고리대금 · 특수협박",
    "tag": "지하 카지노 '골든 잭팟' 보스",
    "charge": "불법 도박장 개설 · 불법 고리대금 · 특수협박",
    "ability": "불법 도박 · 사채 인맥",
    "comment": "구도심 검은 돈 줄기 중 하나. 빚으로 사람 묶어두는 솜씨가 악질이다."
  },
  {
    "num": "#11",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "서유화",
    "name": "서유화",
    "asset": "서유화.wanted.1",
    "role": "관세법 위반 · 대규모 밀수 · 장물알선",
    "tag": "항만 밀수업자",
    "charge": "관세법 위반 · 대규모 밀수 · 장물알선",
    "ability": "밀수 루트 · 장물 알선",
    "comment": "창고 아지트에서 매일 위스키나 들이켜는 술주정뱅이 누나. 근데 밀수망 하나는 확실함."
  },
  {
    "num": "#12",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "권태희",
    "name": "권태희",
    "asset": "권태희.wanted.1",
    "role": "총포·화약류 불법 제조 · 군용 화기 밀매",
    "tag": "총기·군용 화기 밀매상",
    "charge": "총포·화약류 불법 제조 · 군용 화기 밀매",
    "ability": "총포 제조 · 개조 장인",
    "comment": "전직 용병 출신 건스미스. 구도심에 흘러드는 불법 화기 상당수가 이 사람 손을 거친다."
  },
  {
    "num": "#13",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "박해린",
    "name": "박해린",
    "asset": "박해린.wanted.1",
    "role": "밀항단속법 위반 · 도주원조 · 해상 밀수",
    "tag": "밀항 브로커 · 선장",
    "charge": "밀항단속법 위반 · 도주원조 · 해상 밀수",
    "ability": "해상 도주 · 은밀 운송",
    "comment": "바깥세상으로 빠져나갈 배편이 필요하면 결국 거치게 되는 베테랑 선장."
  },
  {
    "num": "#14",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "차세린",
    "name": "차세린",
    "asset": "차세린.wanted.1",
    "role": "불법 도청 · 공갈협박 · 기밀 절취",
    "tag": "뒷골목 정보상 · 스파이",
    "charge": "불법 도청 · 공갈협박 · 기밀 절취",
    "ability": "도청 · 미인계 · 기밀 절취",
    "comment": "편한 동네 언니처럼 웃으면서 남의 약점이랑 녹취 파일을 모으는 여자. 말실수 금지."
  },
  {
    "num": "#15",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "표지유",
    "name": "표지유",
    "asset": "표지유.wanted.1",
    "role": "정보통신망 침입 · 금융전산망 해킹 · 공갈",
    "tag": "블랙햇 해커 · 제로데이",
    "charge": "정보통신망 침입 · 금융전산망 해킹 · 공갈",
    "ability": "전산망 침입 · 해킹",
    "comment": "네온 서버실에 틀어박혀 노는 천재 해커. 경찰 망도 가끔 뚫고 다니니 주의."
  },
  {
    "num": "#16",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "송화령",
    "name": "송화령",
    "asset": "송화령.wanted.1",
    "role": "인신매매 · 영리목적 약취유인 · 불법 감금",
    "tag": "인신매매 · VIP 경매인",
    "charge": "인신매매 · 영리목적 약취유인 · 불법 감금",
    "ability": "뒷세계 경매 네트워크",
    "comment": "고상한 척 굴면서 사람을 상품 취급하는 악질 브로커. 정혜원 쪽 자금과 닿아있는지 확인 필요."
  },
  {
    "num": "#17",
    "section": "검은 돈 · 밀수 · 사기 · 첩보",
    "id": "설나은",
    "name": "설나은",
    "asset": "설나은.wanted",
    "role": "신종 마약 제조 · 마약류 불법 밀매 · 향정신성 약물 유통",
    "tag": "신종 마약 제조자",
    "charge": "신종 마약 제조 · 마약류 불법 밀매 · 향정신성 약물 유통",
    "ability": "약물 합성 · 유통망",
    "comment": "나른한 표정으로 위험한 신종 약물을 찍어내는 화학자. 유통 경로 추적 중."
  },
  {
    "num": "#18",
    "section": "뒷골목의 야성과 광기",
    "id": "강하율",
    "name": "강하율",
    "asset": "강하율.wanted.1",
    "role": "특수폭행 · 상습상해 · 재물손괴",
    "tag": "뒷골목 해결사",
    "charge": "특수폭행 · 상습상해 · 재물손괴",
    "ability": "기동력 · 생존 감각",
    "comment": "조직에 안 얽매이고 발로 뛰는 프리랜서. 의외로 말 통하고 계산도 깔끔한 편."
  },
  {
    "num": "#19",
    "section": "뒷골목의 야성과 광기",
    "id": "염소연",
    "name": "염소연",
    "asset": "염소연.wanted.1",
    "role": "현주건조물 방화 · 연쇄 방화 · 증거인멸",
    "tag": "청부 방화범",
    "charge": "현주건조물 방화 · 연쇄 방화 · 증거인멸",
    "ability": "화재 설계 · 증거 인멸",
    "comment": "멍한 얼굴로 불구경하는 방화광. 현장 증거가 통째로 탔다 싶으면 얘부터 의심."
  },
  {
    "num": "#20",
    "section": "뒷골목의 야성과 광기",
    "id": "류아라",
    "name": "류아라",
    "asset": "류아라.wanted.1",
    "role": "폭발물 불법 제조 · 폭발물 사용 · 건조물 폭파",
    "tag": "프리랜서 폭파범",
    "charge": "폭발물 불법 제조 · 폭발물 사용 · 건조물 폭파",
    "ability": "폭발물 제조 · 폭파",
    "comment": "스릴 찾는 철거·폭파 전문가. 낡은 건물이나 창고가 날아가면 흔적이 남는다."
  },
  {
    "num": "#21",
    "section": "뒷골목의 야성과 광기",
    "id": "모수아",
    "name": "모수아",
    "asset": "모수아.wanted.1",
    "role": "상습 약취유인 · 약물 투여 · 불법 감금",
    "tag": "연쇄 유괴·감금범",
    "charge": "상습 약취유인 · 약물 투여 · 불법 감금",
    "ability": "약물 투여 · 방음 지하실",
    "comment": "다정하게 웃으면서 사람을 방음 지하실에 가두는 타입. 절대 혼자 만나지 말 것."
  },
  {
    "num": "#22",
    "section": "뒷골목의 야성과 광기",
    "id": "임채린",
    "name": "임채린",
    "asset": "임채린.wanted.1",
    "role": "상습 강제추행 · 공연음란 · 풍기문란",
    "tag": "쾌락주의 트러블메이커",
    "charge": "상습 강제추행 · 공연음란 · 풍기문란",
    "ability": "돌발 행동 · 유혹",
    "comment": "사건과는 별개로 구도심 밤거리를 뒤집어 놓는 해맑은 쾌락주의자."
  },
  {
    "num": "#23",
    "section": "뒷골목의 야성과 광기",
    "id": "안세하",
    "name": "안세하",
    "asset": "안세하.wanted",
    "role": "청부살인 · 사체유기 및 훼손 · 증거인멸",
    "tag": "메이드 암살자",
    "charge": "청부살인 · 사체유기 및 훼손 · 증거인멸",
    "ability": "암살 · 사체 처리 · 은밀",
    "comment": "단정한 메이드 차림으로 살상과 뒷정리를 태연하게 끝낸다. 빈틈이 안 보임."
  },
  {
    "num": "#24",
    "section": "이종족 · 특수 수배",
    "id": "용가연",
    "name": "용가연",
    "asset": "용가연.wanted",
    "role": "현금수송차 탈취 · 은행 금고 파괴 · 특수강도",
    "tag": "이종족 · 드래곤",
    "charge": "현금수송차 탈취 · 은행 금고 파괴 · 특수강도",
    "ability": "초괴력 · 금고 파괴",
    "comment": "머리는 꽃밭인데 힘은 재앙급. 은행 금고를 뜯고 다녀도 악의가 없어서 더 골치."
  },
  {
    "num": "#25",
    "section": "이종족 · 특수 수배",
    "id": "리엘",
    "name": "리엘",
    "asset": "리엘.wanted",
    "role": "미인계 약물강도 · 상류층 기밀 절취 · 불법 밀입국",
    "tag": "이종족 · 백은여우",
    "charge": "미인계 약물강도 · 상류층 기밀 절취 · 불법 밀입국",
    "ability": "미인계 · 은밀 절도",
    "comment": "밀입국한 백은여우 수인. 상류층 기밀이나 귀중품을 소리 없이 빼간다."
  },
  {
    "num": "#26",
    "section": "이종족 · 특수 수배",
    "id": "클라라",
    "name": "클라라",
    "asset": "클라라.wanted",
    "role": "밀실 골동품 절도 · 불법 침입 · 기괴 소동 유발",
    "tag": "이종족 · 오토마타",
    "charge": "밀실 골동품 절도 · 불법 침입 · 기괴 소동 유발",
    "ability": "밀실 침입 · 비인간 신체",
    "comment": "무표정 동양풍 골동품 메이드 오토마타. 잠긴 방에서 물건이 사라지면 이쪽 소행."
  },
  {
    "num": "#27",
    "section": "이종족 · 특수 수배",
    "id": "카밀라",
    "name": "카밀라",
    "asset": "카밀라.wanted",
    "role": "혈액원 연쇄 강탈 · 불법 사설 혈액경매 · 특수흡혈상해",
    "tag": "이종족 · 순혈 흡혈귀",
    "charge": "혈액원 연쇄 강탈 · 불법 사설 혈액경매 · 특수흡혈상해",
    "ability": "흡혈 · 초자연 신체",
    "comment": "300년 넘게 산 귀족풍 흡혈귀 영애. 혈액원 연쇄 강탈 건으로 요주의."
  }
];

  const SECTION_SPREADS = [
    { key: 'overview', label: '개요', kind: 'overview' },
    { key: 'roster', label: '인물', kind: 'roster' },
    { key: 'photos', label: '현장 사진', kind: 'photos' },
    { key: 'archive', label: '이전 기록', kind: 'archive' },
  ];

  const ROSTER_NAMES = new Set(ROSTER.map((r) => r.name));
  const PLUGIN_VERSION = 'v1.6.2';
  const DEFAULT_PREFS = {
    dock: 'right',        // 'right' | 'left'
    collapsed: true,
    hidden: false,
    enabled: true,        // 수첩 전체 켜기/끄기
    llmMode: 'ax',        // 'main' | 'ax' | 'off'
    idleStyle: 'cover',   // 'cover' (가죽 표지) | 'tab' (사이드 미니 탭)
    density: 'normal',    // 'normal' | 'compact'
    photosPerPage: 8,     // 8 | 12
    hidePinnedPhotos: false,
    customTitle: '',      // 비어 있으면 '신도연의 수사 수첩'
    top: 210,
    customPos: null,
    onlyTargetBot: true,
    rosterView: 'card',   // 'card' (4명) | 'list' (16명 · 대형 봇 대응)
  };

  // ===========================================================================
  // State
  // ===========================================================================
  let prefs = Object.assign({}, DEFAULT_PREFS);
  let rootDoc = null;
  let hudEl = null;
  let hudBodySig = '';
  let hudListeners = [];
  let hudBuildChain = Promise.resolve();
  let hudCancelDrag = null;
  let unloaded = false;
  let visible = false;
  let activeSpread = 'overview';
  let detailCharName = null;   // 인물 상세 도시에 열림 시 이름
  let detailSnapMode = false;  // 왼쪽 대표 이미지 클릭 시 스냅샷 나열 모드
  let detailSnapChar = null;   // 스냅샷 모드 소유 인물
  let lastFlipDir = null;      // 'next' | 'prev' | 'open' | null
  let editingChar = null;
  let editingGlobal = false;
  let photoPage = 0;           // 현장 사진 탭 페이지 (8장씩)
  let photoFilterChar = null;  // 현장 사진 특정 인물 필터
  let globalSearchQuery = '';  // 상단 통합 검색어
  let recentPinned = [];       // 최근 꽂은 인물 원클릭 칩(최대 2명)
  let pinPopoverPhoto = null;  // 검색/초성 팝오버 대상 사진 객체
  let pinPopoverQuery = '';    // 팝오버 검색어
  let lightboxUrl = '';        // 확대 보기 이미지 URL
  let chatPhotos = [];         // 채팅에서 추출한 삽화 목록
  let pollTimer = null;
  let pollBusy = false;
  let writeBusy = false;
  let isEdgeMinimized = false;
  let hasMinimizedState = false;
  let rosterPage = 0;
  let rosterFilter = 'all';    // 'all' | 'alive' | 'dead'

  let curCharIdx = undefined;
  let curChatIdx = undefined;
  let curChar = null;
  let curChat = null;
  let isTargetBot = false;
  let scriptVars = {};
  let sceneInfo = { date: '', location: '', cast: [] };
  let lastMsgHash = '';

  const assetMap = new Map();
  const assetUrlCache = new Map();
  const inlayUrlCache = new Map();
  const createdBlobUrls = [];

  let btnHamburgerId = null;
  let btnChatId = null;
  let btnSettingId = null;

  // ===========================================================================
  // Utils
  // ===========================================================================
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));

  function isNotebookVarKey(k) {
    return (
      k === 'world_memo' ||
      k === 'canon_notes' ||
      k === 'archive_world' ||
      k === 'archive_log' ||
      k.startsWith('memo_') ||
      k.startsWith('ability_') ||
      k.startsWith('status_') ||
      k.startsWith('photos_') ||
      k.startsWith('cover_') ||
      k === 'notebook_llm_mode'
    );
  }

  const CHO_LIST = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  function getChoseong(str) {
    let out = '';
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i);
      if (code >= 0xAC00 && code <= 0xD7A3) {
        out += CHO_LIST[Math.floor((code - 0xAC00) / 588)] || '';
      } else {
        out += s[i];
      }
    }
    return out;
  }

  function matchesCharQuery(r, qRaw) {
    const q = String(qRaw || '').trim().toLowerCase();
    if (!q) return true;
    const nm = String(r.name || '').toLowerCase();
    const sec = String(r.section || '').toLowerCase();
    const num = String(r.num || '').toLowerCase();
    if (nm.includes(q) || sec.includes(q) || num.includes(q)) return true;
    const cho = getChoseong(r.name);
    if (cho.includes(q)) return true;
    return false;
  }

  function suggestCharsForMsg(rawText, prevText) {
    const cur = String(rawText || '');
    const prv = String(prevText || '');
    const scored = [];
    for (const r of ROSTER) {
      const nm = r.name;
      if (!nm) continue;
      let score = 0;
      const cIdx = cur.indexOf(nm);
      if (cIdx !== -1) score += 10 + Math.min(5, cur.split(nm).length - 1);
      if (score === 0 && prv.indexOf(nm) !== -1) score += 3;
      if (score > 0) scored.push({ name: nm, score, pos: cIdx !== -1 ? cIdx : 99999 });
    }
    scored.sort((a, b) => b.score - a.score || a.pos - b.pos);
    return scored.slice(0, 3).map((x) => x.name);
  }

  function coverPhotoOf(name) {
    const raw = varOf('cover_' + name);
    if (!raw) return null;
    try {
      const obj = JSON.parse(raw);
      return obj && obj.key ? obj : null;
    } catch { return null; }
  }

  async function setCoverPhoto(name, photo, skipRender = false) {
    try {
      if (!photo) {
        await writeNotebookVars({ ['cover_' + name]: '' }, false, skipRender);
        toast(name + ' 대표 이미지를 기본으로 되돌렸어요.', 'ok');
        return;
      }
      const payload = {
        key: String(photo.key),
        inlayId: photo.inlayId || '',
        url: photo.url || '',
        date: photo.date || '',
      };
      await writeNotebookVars({ ['cover_' + name]: JSON.stringify(payload) }, false, skipRender);
      toast(name + ' 대표 이미지를 변경했어요! ★', 'ok');
    } catch (e) {
      console.warn('[JishimHUD] setCoverPhoto error', e);
      toast('대표 변경 실패: ' + (e && e.message ? e.message : String(e)), 'err');
      throw e;
    }
  }

  function pinnedPhotosOf(name) {
    const raw = varOf('photos_' + name);
    if (!raw) return [];
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr.filter((x) => x && x.key) : [];
    } catch { return []; }
  }

  function pinnedOwnersOf(photoKey) {
    const out = [];
    for (const r of ROSTER) {
      if (pinnedPhotosOf(r.name).some((p) => p.key === photoKey)) out.push(r.name);
    }
    return out;
  }

  async function pinPhotoToChar(name, photo, skipRender = false) {
    const list = pinnedPhotosOf(name);
    if (list.some((x) => x.key === photo.key)) {
      toast(name + '에 이미 꽂혀 있는 사진이에요.', 'info');
      return false;
    }
    const next = [{
      key: photo.key,
      inlayId: photo.inlayId || '',
      url: photo.url || '',
      date: photo.date || '',
    }].concat(list).slice(0, 12);
    recentPinned = [name].concat(recentPinned.filter((x) => x !== name)).slice(0, 2);
    await writeNotebookVars({ ['photos_' + name]: JSON.stringify(next) }, false, skipRender);
    toast(name + ' 수사 기록에 스냅샷을 꽂았어요!', 'ok');
    return true;
  }

  async function unpinPhotoFromChar(name, photoKey, skipRender = false) {
    const list = pinnedPhotosOf(name).filter((x) => x.key !== photoKey);
    const patch = { ['photos_' + name]: list.length ? JSON.stringify(list) : '' };
    const cov = coverPhotoOf(name);
    if (cov && cov.key === photoKey) patch['cover_' + name] = '';
    await writeNotebookVars(patch, false, skipRender);
    toast(name + ' 스냅샷을 뗐어요.', 'ok');
  }

  function extractChatPhotos(chat) {
    const out = [];
    const seen = new Set();
    if (!chat || !Array.isArray(chat.message)) return out;
    for (let i = chat.message.length - 1; i >= 0; i--) {
      const m = chat.message[i];
      if (!m || !m.data) continue;
      const raw = String(m.data);
      const prevRaw = (i > 0 && chat.message[i - 1] && chat.message[i - 1].data) ? String(chat.message[i - 1].data) : '';
      const dm = raw.match(/(20\d{2}년\s*\d{1,2}월\s*\d{1,2}일)/) || raw.match(/(20\d{2}-\d{2}-\d{2})/);
      const date = dm ? dm[1] : '';
      const suggested = suggestCharsForMsg(raw, prevRaw);

      const inlays = [...raw.matchAll(/\{\{inlay(?:ed)?::([^}|]+)(?:\|[^}]*)?\}\}/gi)].map((x) => x[1].trim());
      const imgs = [...raw.matchAll(/<img[^>]+src=["']([^"']+)["'][^>]*>/gi)]
        .map((x) => x[1].trim())
        .filter((u) => new RegExp('^https?:|^data:image/', 'i').test(u));

      const count = Math.max(inlays.length, imgs.length);
      for (let j = 0; j < count; j++) {
        const inlayId = inlays[j] || '';
        const url = imgs[j] || '';
        const key = inlayId ? ('inlay:' + inlayId) : url;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        out.push({ key, inlayId, url, date, msgIdx: i + 1, suggested });
      }
    }
    return out;
  }

  async function resolveInlayUrl(inlayId) {
    if (!inlayId) return '';
    if (inlayUrlCache.has(inlayId)) return inlayUrlCache.get(inlayId);
    try {
      if (typeof Risuai.readInlay === 'function') {
        const res = await Risuai.readInlay(inlayId);
        let url = '';
        if (typeof res === 'string' && res) {
          url = res.startsWith('data:') || res.startsWith('http') || res.startsWith('blob:')
            ? res
            : 'data:image/png;base64,' + res;
        } else if (res && typeof res === 'object') {
          if (typeof res.data === 'string' && res.data) {
            const mime = res.ext === 'webp' ? 'image/webp' : (res.ext === 'jpg' || res.ext === 'jpeg') ? 'image/jpeg' : 'image/png';
            url = res.data.startsWith('data:') ? res.data : 'data:' + mime + ';base64,' + res.data;
          } else if (res.data && (res.data instanceof Uint8Array || res.data instanceof ArrayBuffer || ArrayBuffer.isView(res.data))) {
            const bytes = res.data instanceof Uint8Array ? res.data : new Uint8Array(res.data.buffer || res.data);
            url = URL.createObjectURL(new Blob([bytes], { type: 'image/png' }));
            createdBlobUrls.push(url);
          }
        }
        if (url) { inlayUrlCache.set(inlayId, url); return url; }
      }
    } catch { /* ignore */ }
    return '';
  }

  function normAssetKey(name) {
    return String(name || '').trim().toLowerCase();
  }

  function varOf(key) {
    if (!scriptVars) return '';
    if (scriptVars[key] !== undefined && scriptVars[key] !== null) return String(scriptVars[key]);
    const dk = '$' + key;
    if (scriptVars[dk] !== undefined && scriptVars[dk] !== null) return String(scriptVars[dk]);
    return '';
  }

  function setVarObj(obj, key, val) {
    const cleanKey = key.startsWith('$') ? key.slice(1) : key;
    if (val === '' || val === null || val === undefined) {
      delete obj[cleanKey];
      delete obj['$' + cleanKey];
    } else {
      obj[cleanKey] = String(val);
    }
  }

  function isDead(name) {
    const s = varOf('status_' + name).trim().toLowerCase();
    if (s === 'dead' || s === '사망') return true;
    if (s === 'alive' || s === '생존') return false;
    return name === '진시아';
  }

  function splitLines(txt) {
    return String(txt || '')
      .split(/\r?\n/)
      .map((l) => l.replace(/^[\s·•\-*▪▸]+/, '').trim())
      .filter(Boolean);
  }

  function latestLine(txt) {
    const lines = splitLines(txt);
    return lines.length ? lines[lines.length - 1] : '';
  }

  function formatNoteLineHtml(line) {
    const m = String(line || '').match(/^(\[[^\]]+\])\s*(.*)$/);
    if (m) {
      return `<div class="dn-tline"><span class="dn-tag-date">${esc(m[1])}</span><span class="dn-ttext">${esc(m[2])}</span></div>`;
    }
    return `<div class="dn-tline"><span class="dn-ttext">${esc(line)}</span></div>`;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  async function loadPrefs() {
    try {
      const raw = await Risuai.pluginStorage.getItem(K_PREFS);
      if (raw) {
        const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (parsed && typeof parsed === 'object') {
          prefs = Object.assign({}, DEFAULT_PREFS, parsed);
        }
      }
    } catch { /* ignore */ }
  }

  async function savePrefs() {
    try {
      await Risuai.pluginStorage.setItem(K_PREFS, JSON.stringify(prefs));
    } catch { /* ignore */ }
  }

  function findSpreadForChar(name) {
    const idx = ROSTER.findIndex((r) => r.name === name);
    if (idx === -1) return 'overview';
    const per = prefs.rosterView === 'list' ? 16 : 4;
    rosterPage = Math.floor(idx / per);
    return 'roster';
  }

  function toast(msg, kind = 'info') {
    if (visible) {
      const box = document.getElementById('dn-toast');
      if (box) {
        box.textContent = msg;
        box.className = 'dn-toast show ' + kind;
        clearTimeout(box._t);
        box._t = setTimeout(() => { box.className = 'dn-toast'; }, 2600);
        return;
      }
    }
    try { console.log('[JishimHUD]', msg); } catch { /* ignore */ }
  }

  // ===========================================================================
  // Asset Resolution
  // ===========================================================================
  function rebuildAssetMap(ch) {
    assetMap.clear();
    if (!ch || !Array.isArray(ch.additionalAssets)) return;
    for (const item of ch.additionalAssets) {
      if (!Array.isArray(item) || item.length < 2) continue;
      const name = String(item[0] || '').trim();
      const rawPath = String(item[1] || '').trim();
      if (name && rawPath) assetMap.set(normAssetKey(name), rawPath);
    }
  }

  async function resolveAssetUrl(assetName) {
    const rawPath = assetMap.get(normAssetKey(assetName));
    if (!rawPath) return '';
    if (assetUrlCache.has(rawPath)) return assetUrlCache.get(rawPath);
    try {
      if (typeof Risuai.readImage === 'function') {
        const res = await Risuai.readImage(rawPath);
        if (typeof res === 'string' && res) {
          assetUrlCache.set(rawPath, res);
          return res;
        }
        if (res && (res instanceof Uint8Array || res instanceof ArrayBuffer || ArrayBuffer.isView(res))) {
          const bytes = res instanceof Uint8Array ? res : new Uint8Array(res.buffer || res);
          const lower = rawPath.toLowerCase();
          const mime = lower.endsWith('.webp') ? 'image/webp'
            : lower.endsWith('.jpg') || lower.endsWith('.jpeg') ? 'image/jpeg'
            : lower.endsWith('.avif') ? 'image/avif'
            : 'image/png';
          const url = URL.createObjectURL(new Blob([bytes], { type: mime }));
          createdBlobUrls.push(url);
          assetUrlCache.set(rawPath, url);
          return url;
        }
      }
    } catch { /* ignore */ }
    return '';
  }

  // ===========================================================================
  // Live Scene Parser
  // ===========================================================================
  function stripHtmlAndTags(s) {
    return String(s || '')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/div>|<\/p>|<\/li>|<\/span>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/[\t ]+/g, ' ');
  }

  function parseSceneFromChat(chat) {
    const out = { date: '', location: '', cast: [] };
    if (!chat || !Array.isArray(chat.message) || !chat.message.length) return out;
    let raw = '';
    for (let i = chat.message.length - 1; i >= 0; i--) {
      const m = chat.message[i];
      if (!m) continue;
      if (m.role === 'char' || m.role === 'assistant') {
        raw = String(m.data || '');
        if (raw.trim()) break;
      }
    }
    if (!raw) return out;

    // 1. Try grabbing explicit location directly from HTML status badge / pin before stripping tags
    const htmlPin = raw.match(/(?:📍|&#x1f4cd;|&#128205;)\s*([^<\n]{2,40})/i);
    if (htmlPin) {
      out.location = htmlPin[1].replace(/<[^>]+>/g, '').trim();
    }

    const text = stripHtmlAndTags(raw);
    const tail = text.slice(-1800);

    // Date
    const dm = tail.match(/(20\d{2}년\s*\d{1,2}월\s*\d{1,2}일(?:\s*\([일월화수목금토]\))?)/)
      || tail.match(/(20\d{2}-\d{2}-\d{2})/)
      || text.match(/(20\d{2}년\s*\d{1,2}월\s*\d{1,2}일(?:\s*\([일월화수목금토]\))?)/);
    if (dm) out.date = dm[1].trim();

    // Location fallback
    if (!out.location) {
      const locMatch = tail.match(/(?:📍|위치\s*[:：]|장소\s*[:：])\s*([^\n|•]{2,34})/);
      if (locMatch) {
        out.location = locMatch[1].replace(/구름.*|맑음.*|흐림.*|예보.*$/g, '').trim();
      } else {
        const lm2 = tail.match(/(\d{3}호(?:\s*및\s*[^\n.,·]{1,12})?|옥상|원룸|창고|사무실|골목|부두|병원|의원실|로비|카페|바|술집|취조실|지하[^\n.,]{0,8})/);
        if (lm2) out.location = lm2[1].trim();
      }
    }

    // Cast
    const castSet = [];
    const pushName = (n) => { if (n && !castSet.includes(n)) castSet.push(n); };
    const appearIdx = tail.lastIndexOf('등장');
    if (appearIdx !== -1) {
      const slice = tail.slice(appearIdx, appearIdx + 300);
      for (const r of ROSTER) {
        if (slice.includes(r.name)) pushName(r.name);
      }
    }
    if (!castSet.length) {
      for (const r of ROSTER) {
        if (tail.includes(r.name)) pushName(r.name);
      }
    }
    out.cast = castSet.slice(0, 12);
    return out;
  }

  // ===========================================================================
  // Data Sync (read/write active chat scriptstate)
  // ===========================================================================
  function computeSyncSig(ci, chi, chat, vars) {
    const varSig = JSON.stringify(Object.entries(vars || {}).filter(([k]) => isNotebookVarKey(k.replace(/^\$/, ''))).sort());
    const lastMsg = chat && Array.isArray(chat.message) && chat.message.length
      ? String(chat.message[chat.message.length - 1].data || '').slice(-350)
      : '';
    return ci + '|' + chi + '|' + lastMsg + '|' + varSig + '|' + prefs.dock + '|' + prefs.collapsed + '|' + prefs.hidden + '|' + JSON.stringify(prefs.customPos);
  }

  async function syncData(force = false) {
    if (unloaded || pollBusy || writeBusy) return;
    pollBusy = true;
    try {
      const ci = await Risuai.getCurrentCharacterIndex();
      const ch = await Risuai.getCharacter();
      if (!ch) {
        isTargetBot = false;
        curChar = null;
        await updateHudVisibility();
        return;
      }

      const charChanged = !curChar || curChar.chaId !== ch.chaId;
      curCharIdx = ci;
      curChar = ch;
      isTargetBot = ch.chaId === TARGET_CHA_ID || String(ch.name || '').includes('지심수배');

      if (charChanged) {
        rebuildAssetMap(ch);
        assetUrlCache.clear();
      }

      if (!isTargetBot && prefs.onlyTargetBot) {
        await updateHudVisibility();
        return;
      }

      const chi = await Risuai.getCurrentChatIndex();
      curChatIdx = chi;
      const chat = await Risuai.getChatFromIndex(ci, chi);
      curChat = chat;

      const vars = (chat && chat.scriptstate && typeof chat.scriptstate === 'object') ? chat.scriptstate : {};
      const sig = computeSyncSig(ci, chi, chat, vars);

      if (!force && sig === lastMsgHash) {
        await updateHudVisibility();
        return;
      }
      lastMsgHash = sig;
      scriptVars = Object.assign({}, vars);
      sceneInfo = parseSceneFromChat(chat);
      chatPhotos = extractChatPhotos(chat);

      await renderHud();
      if (visible) await renderModalContent();
    } catch (e) {
      console.warn('[JishimHUD] sync error', e);
    } finally {
      pollBusy = false;
    }
  }

  async function writeNotebookVars(updates, replaceAll = false, skipRender = false) {
    if (curCharIdx === undefined || curChatIdx === undefined) {
      throw new Error('현재 채팅방을 찾을 수 없습니다.');
    }
    writeBusy = true;
    try {
      const fresh = await Risuai.getChatFromIndex(curCharIdx, curChatIdx);
      if (!fresh || typeof fresh !== 'object') throw new Error('채팅 데이터 로드 실패');
      const nextState = Object.assign({}, fresh.scriptstate && typeof fresh.scriptstate === 'object' ? fresh.scriptstate : {});
      if (replaceAll) {
        for (const k of Object.keys(nextState)) {
          if (isNotebookVarKey(k.replace(/^\$/, ''))) delete nextState[k];
        }
      }
      for (const [k, v] of Object.entries(updates)) {
        const clean = k.replace(/^\$/, '');
        if (!isNotebookVarKey(clean)) continue;
        setVarObj(nextState, clean, v);
      }
      fresh.scriptstate = nextState;
      await Risuai.setChatToIndex(curCharIdx, curChatIdx, fresh);
      scriptVars = Object.assign({}, nextState);
      curChat = fresh;
      lastMsgHash = computeSyncSig(curCharIdx, curChatIdx, fresh, nextState);
      await renderHud();
      if (visible && !skipRender) await renderModalContent();
    } finally {
      writeBusy = false;
    }
  }

  // ===========================================================================
  // Backup / Restore
  // ===========================================================================
  function collectBackupObj() {
    const data = {};
    for (const [k, v] of Object.entries(scriptVars || {})) {
      const clean = k.replace(/^\$/, '');
      if (!isNotebookVarKey(clean)) continue;
      if (v === '' || v === null || v === undefined) continue;
      data[clean] = String(v);
    }
    return data;
  }

  function downloadBackup() {
    const data = collectBackupObj();
    const count = Object.keys(data).length;
    const now = new Date();
    const stamp = now.getFullYear()
      + String(now.getMonth() + 1).padStart(2, '0')
      + String(now.getDate()).padStart(2, '0')
      + '_' + String(now.getHours()).padStart(2, '0')
      + String(now.getMinutes()).padStart(2, '0');
    const payload = JSON.stringify({
      format: 'jishim_doyeon_notebook_v1',
      exportedAt: now.toISOString(),
      chaId: curChar ? curChar.chaId : TARGET_CHA_ID,
      count,
      data,
    }, null, 2);

    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jishim_notebook_' + stamp + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('수사 수첩 백업 저장 완료 (' + count + '개 항목)', 'ok');
  }

  function triggerRestore() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json,text/plain';
    input.onchange = async () => {
      const file = input.files && input.files[0];
      if (!file) return;
      try {
        let raw = (await file.text()).trim();
        raw = raw.replace(/^!수첩복원\s+/, '');
        const parsed = JSON.parse(raw);
        const obj = (parsed && parsed.data && typeof parsed.data === 'object') ? parsed.data : parsed;
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
          throw new Error('올바른 수첩 백업 JSON 형식이 아닙니다.');
        }
        const filtered = {};
        let count = 0;
        for (const [k, v] of Object.entries(obj)) {
          const clean = k.replace(/^\$/, '');
          if (!isNotebookVarKey(clean)) continue;
          filtered[clean] = String(v ?? '');
          count++;
        }
        if (!count) throw new Error('복원할 수첩 항목이 없습니다.');
        await writeNotebookVars(filtered, false);
        toast('수첩 복원 완료! (' + count + '개 항목 반영)', 'ok');
      } catch (e) {
        toast('복원 실패: ' + (e && e.message ? e.message : String(e)), 'err');
      }
    };
    input.click();
  }

  // ===========================================================================
  // Safe mainDom Helpers + Real Pointer Dragging
  // ===========================================================================
  async function safeCss(el, obj) {
    const txt = Object.entries(obj).map(([k, v]) => k + ':' + v).join(';');
    try { if (typeof el.setStyleAttribute === 'function') { await el.setStyleAttribute(txt); return; } } catch { /* next */ }
    for (const [k, v] of Object.entries(obj)) {
      try { await el.setStyle(k, v); } catch { /* ignore */ }
    }
  }

  async function safeText(el, text) {
    try { if (typeof el.setTextContent === 'function') { await el.setTextContent(String(text)); return; } } catch { /* next */ }
    try { await el.setInnerHTML(esc(text)); } catch { /* ignore */ }
  }

  async function safeMake(tag, text, css) {
    const el = await rootDoc.createElement(tag);
    if (css) await safeCss(el, css);
    if (text != null) await safeText(el, text);
    return el;
  }

  async function hudOn(el, type, fn) {
    try {
      const id = await el.addEventListener(type, fn);
      hudListeners.push({ el, type, id });
    } catch { /* ignore */ }
  }

  async function releaseHudListeners() {
    if (hudCancelDrag) { try { hudCancelDrag(); } catch { /* ignore */ } hudCancelDrag = null; }
    const items = hudListeners.splice(0);
    await Promise.all(items.map(async ({ el, type, id }) => {
      try { if (id != null && el) await el.removeEventListener(type, id); } catch { /* ignore */ }
    }));
  }

  async function ensureRootDoc() {
    if (!rootDoc) rootDoc = await Risuai.getRootDocument();
    return rootDoc;
  }

  async function getViewportSize(body) {
    try {
      const r = await body.getBoundingClientRect();
      if (r && r.width > 100 && r.height > 100) return { w: Number(r.width), h: Number(r.height) };
    } catch { /* ignore */ }
    return { w: 1440, h: 900 };
  }

  let lastDragAt = 0;

  function wireHudDrag(wrap, handle, body) {
    let moveId = null;
    let upId = null;
    let cancelId = null;
    let start = null;
    let cur = null;
    let moved = false;
    let busy = false;
    let pending = null;

    const detach = async () => {
      const ids = [['pointermove', moveId], ['pointerup', upId], ['pointercancel', cancelId]];
      moveId = upId = cancelId = null;
      await Promise.all(ids.map(async ([t, id]) => {
        if (id != null && rootDoc) { try { await rootDoc.removeEventListener(t, id); } catch { /* ignore */ } }
      }));
    };

    const pump = () => {
      if (busy || !pending || hudEl !== wrap) return;
      const p = pending; pending = null;
      busy = true;
      Promise.all([
        wrap.setStyle('left', p.left + 'px'),
        wrap.setStyle('top', p.top + 'px'),
        wrap.setStyle('right', 'auto'),
      ]).catch(() => {}).finally(() => {
        busy = false;
        if (pending) pump();
      });
    };

    const finish = async () => {
      const finalPos = cur;
      const didMove = moved;
      start = null; cur = null; pending = null; moved = false;
      await detach();
      if (didMove && finalPos && hudEl === wrap) {
        lastDragAt = Date.now();
        prefs.customPos = { left: Math.round(finalPos.left), top: Math.round(finalPos.top) };
        await savePrefs();
      }
    };

    hudCancelDrag = () => { start = null; cur = null; pending = null; moved = false; detach(); };

    hudOn(handle, 'pointerdown', async (e) => {
      try {
        const x = Number(e && e.clientX);
        const y = Number(e && e.clientY);
        if (!isFinite(x) || !isFinite(y)) return;
        if (e && typeof e.button === 'number' && e.button > 0) return;

        let left = 0, top = prefs.top, w = 84, h = 118;
        try {
          const r = await wrap.getBoundingClientRect();
          if (r) {
            left = Number(r.left); top = Number(r.top);
            if (Number(r.width) > 40) w = Number(r.width);
            if (Number(r.height) > 40) h = Number(r.height);
          }
        } catch { /* ignore */ }
        const lim = await getViewportSize(body);
        start = { x, y, left, top, w, h, lim };
        cur = { left, top };
        moved = false;

        await detach();
        moveId = await rootDoc.addEventListener('pointermove', (ev) => {
          if (!start) return;
          if (ev && typeof ev.buttons === 'number' && (ev.buttons & 1) === 0) { finish(); return; }
          const cx = Number(ev && ev.clientX);
          const cy = Number(ev && ev.clientY);
          if (!isFinite(cx) || !isFinite(cy)) return;
          const dx = cx - start.x;
          const dy = cy - start.y;
          if (!moved && Math.hypot(dx, dy) < 6) return;
          moved = true;
          const nextLeft = clamp(start.left + dx, 6, Math.max(6, start.lim.w - start.w - 6));
          const nextTop = clamp(start.top + dy, 8, Math.max(8, start.lim.h - start.h - 8));
          cur = { left: nextLeft, top: nextTop };
          pending = cur;
          pump();
        });
        upId = await rootDoc.addEventListener('pointerup', finish);
        cancelId = await rootDoc.addEventListener('pointercancel', finish);
      } catch { /* ignore */ }
    });
  }

  async function removeHud() {
    await releaseHudListeners();
    if (hudEl) {
      try { await hudEl.remove(); } catch { /* ignore */ }
      hudEl = null;
    }
  }

  async function updateHudVisibility() {
    const shouldShow = !unloaded && !prefs.hidden && (isTargetBot || !prefs.onlyTargetBot);
    if (!shouldShow) {
      if (hudEl) await removeHud();
      return;
    }
    if (!hudEl) await renderHud();
  }

  function renderHud() {
    hudBuildChain = hudBuildChain.then(() => renderHudInner()).catch((e) => console.warn('[JishimHUD] renderHud', e));
    return hudBuildChain;
  }

  async function renderHudInner() {
    if (unloaded || prefs.hidden || prefs.enabled === false || (!isTargetBot && prefs.onlyTargetBot)) {
      if (hudEl) await removeHud();
      return;
    }
    const doc = await ensureRootDoc();
    if (!doc) return;
    const body = await doc.querySelector('body');
    if (!body) return;

    const showMiniTab = isEdgeMinimized || prefs.idleStyle === 'tab';
    const sig = JSON.stringify({
      d: prefs.dock, t: prefs.top, cp: prefs.customPos,
      ot: prefs.onlyTargetBot, en: prefs.enabled, em: showMiniTab,
    });
    if (hudEl && sig === hudBodySig) return;
    hudBodySig = sig;

    await removeHud();

    // 최소화(—) 또는 기본 대기 '사이드 미니 탭' 상태: 리스헬퍼 스타일 사이드 미니 탭 부착!
    if (showMiniTab) {
      const isLeft = prefs.dock === 'left';
      const tabWrap = await safeMake('div', null, {
        position: 'fixed',
        'z-index': '960',
        top: clamp(Number(prefs.top) || 240, 64, 760) + 'px',
        [isLeft ? 'left' : 'right']: '0',
        'font-family': '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
        'user-select': 'none',
      });
      try { await tabWrap.setAttribute('data-jishim-hud', '1'); } catch { /* ignore */ }

      const pill = await safeMake('button', null, {
        width: '32px',
        height: '86px',
        padding: '6px 0',
        border: '1px solid rgba(212,175,112,0.55)',
        [isLeft ? 'border-left' : 'border-right']: 'none',
        'border-radius': isLeft ? '0 10px 10px 0' : '10px 0 0 10px',
        background: 'linear-gradient(180deg, rgba(44,24,20,0.95), rgba(24,15,13,0.97))',
        'box-shadow': isLeft ? '4px 6px 16px rgba(0,0,0,0.45)' : '-4px 6px 16px rgba(0,0,0,0.45)',
        color: '#f0d8a3',
        cursor: 'pointer',
        display: 'flex',
        'flex-direction': 'column',
        'align-items': 'center',
        'justify-content': 'center',
        gap: '5px',
      });
      try { await pill.setAttribute('title', '수사 수첩 다시 펼치기 (보던 페이지 유지)'); } catch { /* ignore */ }

      await pill.appendChild(await safeMake('span', '🗂️', {
        'font-size': '13px', 'line-height': '1', 'pointer-events': 'none',
      }));
      await pill.appendChild(await safeMake('span', '수첩', {
        'font-size': '10px', 'font-weight': '800', 'writing-mode': 'vertical-rl',
        'letter-spacing': '0.14em', color: '#ebd09a', 'pointer-events': 'none',
      }));

      await hudOn(pill, 'click', async () => {
        isEdgeMinimized = false;
        hudBodySig = '';
        await openNotebook(null, false, false);
      });

      await tabWrap.appendChild(pill);
      await body.appendChild(tabWrap);
      hudEl = tabWrap;
      return;
    }

    // 기본 상태: 닫힌 가죽 수첩 표지 (현장 모니터 카드 없음 · 클릭 시 바로 수첩 개요 열림!)
    const posCss = {};
    if (prefs.customPos && typeof prefs.customPos.left === 'number' && typeof prefs.customPos.top === 'number') {
      posCss.left = clamp(prefs.customPos.left, 6, 1800) + 'px';
      posCss.top = clamp(prefs.customPos.top, 8, 1200) + 'px';
      posCss.right = 'auto';
    } else {
      posCss.top = clamp(Number(prefs.top) || 210, 48, 720) + 'px';
      posCss[prefs.dock === 'left' ? 'left' : 'right'] = '12px';
    }

    const wrap = await safeMake('div', null, Object.assign({
      position: 'fixed',
      'z-index': '960',
      width: '78px',
      'box-sizing': 'border-box',
      'font-family': '"Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
      color: '#ece2d0',
      'user-select': 'none',
    }, posCss));
    try { await wrap.setAttribute('data-jishim-hud', '1'); } catch { /* ignore */ }

    const coverBtn = await safeMake('button', null, {
      position: 'relative',
      width: '78px',
      height: '128px',
      padding: '0',
      border: 'none',
      background: 'transparent',
      'background-image': 'url("' + COVER_DATA_URL + '")',
      'background-size': 'contain',
      'background-repeat': 'no-repeat',
      'background-position': 'center',
      filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.68))',
      cursor: 'pointer',
      display: 'flex',
      'flex-direction': 'column',
      'align-items': 'center',
      'justify-content': 'center',
      'touch-action': 'none',
    });
    const bookTitle = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
    try { await coverBtn.setAttribute('title', bookTitle + ' (클릭: 열기 · 드래그: 이동 · 빨간 책갈피: 사이드 탭)'); } catch { /* ignore */ }

    const titlePlate = await safeMake('div', null, {
      display: 'flex', 'flex-direction': 'column', 'align-items': 'center', 'justify-content': 'center',
      'pointer-events': 'none',
      'text-shadow': '0 1px 4px rgba(0,0,0,0.95)',
      'letter-spacing': '0.11em',
      'margin-top': '-18px',
    });
    await titlePlate.appendChild(await safeMake('span', 'CASE FILE', {
      color: '#f0d8a3', 'font-size': '8px', 'font-weight': '800', 'line-height': '1.1',
    }));
    await coverBtn.appendChild(titlePlate);

    // 아래 빨간 책갈피 투명 클릭 영역: 누르면 리스헬퍼형 사이드 미니 탭으로 접기!
    const ribbonHit = await safeMake('button', null, {
      position: 'absolute',
      bottom: '0',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '26px',
      height: '30px',
      padding: '0',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      'z-index': '3',
    });
    try { await ribbonHit.setAttribute('title', '책갈피: 사이드 미니 탭으로 접기'); } catch { /* ignore */ }
    await hudOn(ribbonHit, 'click', async (e) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      if (Date.now() - lastDragAt < 260) return;
      isEdgeMinimized = true;
      hudBodySig = '';
      await renderHud();
    });

    await hudOn(coverBtn, 'click', async () => {
      if (Date.now() - lastDragAt < 260) return;
      isEdgeMinimized = false;
      await openNotebook('overview', false, false);
    });

    await wrap.appendChild(coverBtn);
    await wrap.appendChild(ribbonHit);
    await body.appendChild(wrap);
    hudEl = wrap;
    wireHudDrag(wrap, coverBtn, body);
  }

  // ===========================================================================
  // Full Open Leather Casebook Modal (iframe UI)
  // ===========================================================================
  function injectModalStyles() {
    if (document.getElementById('dn-style')) return;
    const style = document.createElement('style');
    style.id = 'dn-style';
    style.textContent = `
      * { box-sizing: border-box; }
      html, body {
        margin: 0; padding: 0; width: 100%; height: 100%;
        background: transparent;
        font-family: "Pretendard", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif;
        overflow: hidden;
      }
      .dn-backdrop {
        position: fixed; inset: 0;
        background: rgba(7, 8, 12, 0.74);
        display: flex; align-items: center; justify-content: center;
        padding: 14px;
      }
      .dn-shell {
        width: min(960px, 97vw);
        max-height: 92vh;
        display: flex; flex-direction: column;
        border-radius: 14px;
        background: linear-gradient(160deg, #271e19, #18120f);
        border: 1.5px solid #8c6d42;
        box-shadow: 0 28px 80px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,228,180,0.16);
        overflow: hidden;
      }
      .dn-topbar {
        display: flex; align-items: center; gap: 6px; flex-wrap: nowrap;
        padding: 8px 12px;
        background: linear-gradient(90deg, #1b1411, #2a1c17, #1b1411);
        border-bottom: 1px solid rgba(184,147,90,0.34);
      }
      .dn-brand {
        font-size: 12.5px; font-weight: 800; color: #f0dfbd;
        margin-right: 4px; white-space: nowrap;
        display: flex; align-items: center; gap: 6px; flex: none;
      }
      .dn-brand-dot {
        width: 10px; height: 10px; border-radius: 50%; flex: none;
        background: #c93d3d; box-shadow: 0 0 8px rgba(201,61,61,0.85);
        cursor: pointer; border: none; padding: 0;
        transition: transform 0.14s ease, box-shadow 0.14s ease;
      }
      .dn-brand-dot:hover { transform: scale(1.22); box-shadow: 0 0 12px rgba(255,112,112,0.95); }
      .dn-tabs {
        display: flex; gap: 3px; flex-wrap: nowrap; flex: 1;
        overflow-x: auto; scrollbar-width: none;
      }
      .dn-tabs::-webkit-scrollbar { display: none; }
      .dn-tab {
        padding: 4px 7px; border-radius: 6px; white-space: nowrap; flex: none;
        border: 1px solid rgba(184,147,90,0.22);
        background: rgba(255,255,255,0.04);
        color: #c9b694; font-size: 10.5px; font-weight: 600;
        cursor: pointer; transition: background 0.12s, color 0.12s;
      }
      .dn-tab:hover { background: rgba(184,147,90,0.16); color: #f5e9d0; }
      .dn-tab.active {
        background: linear-gradient(135deg, #742525, #4d1717);
        border-color: #c99e63; color: #fff5e1;
      }
      .dn-actions {
        display: flex; gap: 4px; align-items: center; flex: none;
      }
      .dn-act {
        padding: 4px 8px; border-radius: 6px; white-space: nowrap;
        border: 1px solid rgba(184,147,90,0.35);
        background: rgba(255,255,255,0.06);
        color: #e6d3b1; font-size: 10.5px; font-weight: 600; cursor: pointer;
      }
      .dn-act:hover { background: rgba(184,147,90,0.22); }
      .dn-act.close {
        background: rgba(160,42,42,0.45); border-color: rgba(220,90,90,0.55); color: #ffeaea;
      }
      .dn-book {
        display: grid;
        grid-template-columns: 1fr 22px 1fr;
        padding: 12px;
        gap: 0;
        overflow-y: auto;
        background: #231a15;
      }
      .dn-page {
        position: relative;
        min-height: 465px;
        background: #efe5d1;
        color: #2b221b;
        border-radius: 6px;
        padding: 0 14px 14px 28px;
        box-shadow: inset 0 0 28px rgba(105,78,46,0.16);
        display: flex; flex-direction: column;
      }
      .dn-page::before {
        content: "";
        position: absolute; top: 0; bottom: 0; left: 16px;
        width: 1px; background: rgba(186,66,66,0.45);
      }
      .dn-page-top {
        height: 30px; flex: none;
        display: flex; align-items: center; justify-content: space-between;
        border-bottom: 1.5px solid rgba(72,50,31,0.32);
        margin-bottom: 10px;
        font-size: 11px; font-weight: 800; color: #543723;
        letter-spacing: 0.03em;
      }
      .dn-rings {
        display: flex; flex-direction: column; align-items: center; justify-content: space-evenly;
        padding: 18px 0;
      }
      .dn-ring {
        width: 18px; height: 9px; border-radius: 999px;
        background: linear-gradient(180deg, #d7c7aa, #6b563a 55%, #b59d78);
        box-shadow: 0 2px 4px rgba(0,0,0,0.55);
      }
      .dn-banner {
        width: 100%; height: 116px; border-radius: 6px; overflow: hidden;
        background: linear-gradient(135deg, #211c1a, #3a2d24);
        margin-bottom: 9px; position: relative;
        border: 1px solid rgba(82,60,38,0.35);
        flex: none;
      }
      .dn-banner img { width: 100%; height: 100%; object-fit: cover; display: block; }
      .dn-banner-cap {
        position: absolute; left: 0; right: 0; bottom: 0;
        padding: 5px 9px;
        background: linear-gradient(transparent, rgba(12,10,9,0.84));
        color: #f4e6cb; font-size: 11px; font-weight: 700;
      }
      .dn-note {
        background: #f8f1e2;
        border: 1px solid rgba(110,82,50,0.28);
        border-radius: 6px;
        padding: 9px 10px;
        margin-bottom: 8px;
        font-size: 11.5px; line-height: 1.5; color: #2f251c;
        word-break: keep-all;
      }
      .dn-note-title {
        font-size: 10.5px; font-weight: 800; color: #7e2828;
        margin-bottom: 5px; display: flex; justify-content: space-between; align-items: center;
      }
      .dn-kv-row {
        display: grid; grid-template-columns: 44px 1fr; gap: 6px;
        align-items: start; margin-bottom: 4px; font-size: 11px; line-height: 1.45;
      }
      .dn-kv-row b { color: #6c4327; font-weight: 800; }
      .dn-mini-btn {
        padding: 2px 7px; font-size: 10px; font-weight: 700;
        border-radius: 4px; border: 1px solid rgba(110,82,50,0.35);
        background: #eadbc0; color: #47301d; cursor: pointer;
      }
      .dn-mini-btn:hover { background: #dec9a4; }
      .dn-mini-btn.dead-btn { background: #f2d5d5; border-color: #b85b5b; color: #7e1e1e; }

      /* Polaroid roster grid — balanced tall cards, zero dead bottom margin */
      .dn-polaroid-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
        flex: 1; align-content: stretch;
      }
      .dn-card {
        background: #fcf8ef;
        border: 1px solid rgba(90,68,45,0.34);
        border-radius: 6px;
        padding: 7px;
        box-shadow: 0 3px 9px rgba(0,0,0,0.13);
        display: flex; flex-direction: column; gap: 5px;
        cursor: pointer; transition: transform 0.12s, box-shadow 0.12s;
      }
      .dn-card:hover { transform: translateY(-2px); box-shadow: 0 7px 16px rgba(0,0,0,0.18); }
      .dn-card.dead .dn-photo img { filter: grayscale(100%) contrast(1.08) brightness(0.84); }
      .dn-photo {
        width: 100%; height: 196px;
        background: #2b231d;
        border-radius: 4px; overflow: hidden;
        position: relative;
        display: flex; align-items: center; justify-content: center;
        color: #ccb792; font-size: 20px; font-weight: 800;
      }
      .dn-photo img {
        width: 100%; height: 100%; object-fit: cover; object-position: center 14%; display: block;
      }
      .dn-pol-no {
        position: absolute; right: 5px; bottom: 5px;
        padding: 1px 5px; border-radius: 3px;
        background: rgba(18,14,12,0.78); color: #f0dfc0;
        font-size: 9.5px; font-weight: 700;
      }
      .dn-stamp {
        position: absolute; top: 50%; left: 50%;
        transform: translate(-50%, -50%) rotate(-12deg);
        padding: 3px 7px;
        border: 2px solid #b82525; color: #b82525;
        background: rgba(250,240,228,0.88);
        font-size: 10px; font-weight: 900;
        white-space: nowrap; letter-spacing: 0.04em; border-radius: 3px;
      }
      .dn-cname {
        font-size: 12.5px; font-weight: 800; color: #241912;
        display: flex; justify-content: space-between; align-items: center;
      }
      .dn-ctag { font-size: 10px; font-weight: 700; color: #8c2e2e; }
      .dn-crole { font-size: 10.5px; color: #4e3b2b; line-height: 1.38; }
      .dn-cpreview {
        background: #f3e8d2; border-radius: 4px; padding: 6px 7px;
        margin-top: auto;
      }
      .dn-cpreview-txt {
        font-size: 10px; color: #5b4938; line-height: 1.44;
        display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical;
        overflow: hidden; text-overflow: ellipsis; word-break: keep-all;
        padding: 0; margin: 0;
      }
      .dn-card-hint {
        font-size: 9.5px; color: #8f7559; text-align: right; font-weight: 600;
      }

      /* Footer page navigation bar */
      .dn-foot {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 7px 14px;
        background: linear-gradient(90deg, #1b1411, #261b16, #1b1411);
        border-top: 1px solid rgba(184,147,90,0.3);
      }
      .dn-fbtn {
        min-width: 118px; padding: 5px 11px; border-radius: 6px;
        border: 1px solid rgba(184,147,90,0.36);
        background: rgba(255,255,255,0.06);
        color: #eddcc0; font-size: 11px; font-weight: 700;
        cursor: pointer; transition: background 0.14s, transform 0.1s;
        white-space: nowrap;
      }
      .dn-fbtn:hover { background: rgba(184,147,90,0.22); }
      .dn-fbtn:active { transform: scale(0.97); }
      .dn-fbtn.next { text-align: right; }
      .dn-fbtn.prev { text-align: left; }
      .dn-fmid {
        font-size: 11px; font-weight: 700; color: #c7b08a;
        letter-spacing: 0.06em; text-align: center;
      }
      .dn-fbtn.mid {
        min-width: auto; padding: 5px 14px;
        background: linear-gradient(135deg, #6e2323, #4a1717);
        border-color: rgba(212,175,112,0.52); color: #fbf0dc;
        text-align: center;
      }
      .dn-fbtn.mid:hover { background: linear-gradient(135deg, #842c2c, #5c1e1e); }

      /* 3D Page-Flip / Bookmark Turn Animations */
      .dn-book {
        perspective: 1500px;
      }
      @keyframes dnTurnNext {
        0% {
          opacity: 0.35;
          transform: rotateY(-18deg) translateX(18px) scale(0.985);
          box-shadow: -22px 0 32px rgba(0,0,0,0.28);
        }
        60% {
          opacity: 1;
          transform: rotateY(2deg) translateX(-2px) scale(1);
        }
        100% {
          opacity: 1;
          transform: rotateY(0deg) translateX(0) scale(1);
        }
      }
      @keyframes dnTurnPrev {
        0% {
          opacity: 0.35;
          transform: rotateY(18deg) translateX(-18px) scale(0.985);
          box-shadow: 22px 0 32px rgba(0,0,0,0.28);
        }
        60% {
          opacity: 1;
          transform: rotateY(-2deg) translateX(2px) scale(1);
        }
        100% {
          opacity: 1;
          transform: rotateY(0deg) translateX(0) scale(1);
        }
      }
      @keyframes dnTurnOpen {
        0% {
          opacity: 0.3;
          transform: rotateY(-12deg) scale(0.97);
        }
        100% {
          opacity: 1;
          transform: rotateY(0deg) scale(1);
        }
      }
      .dn-book.flip-next .dn-page:last-child {
        transform-origin: left center;
        animation: dnTurnNext 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .dn-book.flip-prev .dn-page:first-child {
        transform-origin: right center;
        animation: dnTurnPrev 0.34s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      @keyframes dnUnfoldBook {
        0% { opacity: 0; transform: scaleX(0.91) scaleY(0.96) translateY(8px); }
        60% { opacity: 1; transform: scaleX(1.008) scaleY(1) translateY(0); }
        100% { opacity: 1; transform: scaleX(1) scaleY(1) translateY(0); }
      }
      .dn-book.flip-open .dn-page {
        transform-origin: center center;
        animation: dnUnfoldBook 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .dn-book.flip-open .dn-page:first-child { transform-origin: right center; }
      .dn-book.flip-open .dn-page:last-child { transform-origin: left center; }

      /* Photo Album (A) & Pinned Snapshots (B) + Lightbox */
      .dn-pgrid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 8px; flex: 1;
      }
      .dn-pcard {
        background: #fcf8ef; border: 1px solid rgba(90,68,45,0.32); border-radius: 5px;
        padding: 5px; display: flex; flex-direction: column; gap: 4px;
        box-shadow: 0 2px 7px rgba(0,0,0,0.12);
      }
      .dn-pthumb {
        width: 100%; height: 154px; border-radius: 3px; overflow: hidden;
        background: #231c18; position: relative; cursor: zoom-in;
        display: flex; align-items: center; justify-content: center;
        color: #aa9675; font-size: 10px;
      }
      .dn-pthumb img {
        width: 100%; height: 100%; object-fit: cover; object-position: center 20%; display: block;
      }
      .dn-pmeta {
        font-size: 9.5px; color: #6d5540; display: flex; justify-content: space-between; font-weight: 700;
      }
      .dn-psug-row {
        display: flex; gap: 3px; align-items: center; flex-wrap: nowrap; overflow: hidden;
      }
      .dn-psug-chip {
        border: 1px solid rgba(110,82,50,0.38); background: #f4e8d2; color: #4a2e1f;
        border-radius: 999px; font-size: 9.5px; font-weight: 700; padding: 1px 6px;
        cursor: pointer; white-space: nowrap; flex: 0 1 auto; overflow: hidden; text-overflow: ellipsis;
      }
      .dn-psug-chip:hover { background: #e8d2ad; }
      .dn-psug-chip.on { background: #7f2929; color: #fff6ea; border-color: #6b1d1d; }
      .dn-psug-plus {
        margin-left: auto; flex: none; width: 19px; height: 19px; border-radius: 50%;
        border: 1px solid rgba(110,82,50,0.45); background: #fffdf7; color: #4a2e1f;
        font-size: 12px; font-weight: 800; line-height: 1; cursor: pointer;
        display: inline-flex; align-items: center; justify-content: center; padding: 0;
      }
      .dn-psug-plus:hover { background: #e8d2ad; }
      .dn-ppin-row {
        display: flex; gap: 3px; align-items: center;
      }
      .dn-pselect {
        flex: 1; min-width: 0; font-size: 9.5px; padding: 2px 3px;
        border-radius: 4px; border: 1px solid rgba(110,82,50,0.35); background: #fffdf7; color: #2b2119;
      }
      .dn-pbadges {
        display: flex; flex-wrap: wrap; gap: 3px;
      }
      .dn-pbadge {
        font-size: 9.5px; background: #eedcc4; color: #6b2424; padding: 1px 5px;
        border-radius: 3px; font-weight: 700; display: inline-flex; align-items: center; gap: 3px;
      }
      .dn-pbadge button {
        border: none; background: transparent; color: #9c2b2b; cursor: pointer; padding: 0; font-size: 10px; line-height: 1;
      }
      .dn-evid-frame.can-flip { cursor: pointer; }
      .dn-evid-frame.can-flip img { transition: opacity 0.16s ease, transform 0.2s ease; }
      .dn-slide-badge {
        position: absolute; top: 8px; left: 8px; z-index: 4;
        background: rgba(18,12,10,0.74); color: #f7ead1;
        font-size: 10px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
        border: 1px solid rgba(214,180,122,0.45); pointer-events: none;
      }
      .dn-slide-zoom {
        position: absolute; top: 8px; right: 8px; z-index: 4;
        width: 26px; height: 26px; border-radius: 50%;
        background: rgba(18,12,10,0.72); color: #fff6e6;
        border: 1px solid rgba(214,180,122,0.45); cursor: zoom-in;
        font-size: 12px; display: flex; align-items: center; justify-content: center; padding: 0;
      }
      .dn-slide-zoom:hover { background: rgba(127,41,41,0.9); }
      .dn-slide-dots {
        position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); z-index: 4;
        display: flex; gap: 5px; padding: 3px 8px; border-radius: 999px;
        background: rgba(18,12,10,0.58);
      }
      .dn-slide-dot {
        width: 7px; height: 7px; border-radius: 50%; border: none; padding: 0;
        background: rgba(255,244,226,0.42); cursor: pointer;
      }
      .dn-slide-dot.on { background: #f2c97d; transform: scale(1.2); }
      .dn-pol-star {
        position: absolute; top: 5px; left: 5px;
        background: rgba(127,41,41,0.88); color: #ffe4a3;
        font-size: 9.5px; font-weight: 900; padding: 1px 5px; border-radius: 3px;
      }
      .dn-slide-actions {
        margin-top: 6px; display: flex; gap: 5px; align-items: center; flex-wrap: wrap;
      }
      .dn-slide-actions .dn-mini-btn.star-btn {
        background: #7f2929; color: #fff5e2; border-color: #6b1d1d;
      }
      .dn-slide-actions .dn-mini-btn.star-btn:hover { background: #9b3535; }
      .dn-pin-pop-bg {
        position: fixed; inset: 0; z-index: 9998; background: rgba(8,5,4,0.58);
        display: flex; align-items: center; justify-content: center; padding: 16px;
      }
      .dn-pin-pop {
        width: min(440px, 92vw); max-height: 76vh; display: flex; flex-direction: column;
        background: #fbf5e9; border: 1.5px solid #8a6c45; border-radius: 10px;
        box-shadow: 0 22px 50px rgba(0,0,0,0.62); overflow: hidden; color: #2b2119;
      }
      .dn-pin-pop-hd {
        display: flex; align-items: center; justify-content: space-between;
        padding: 9px 12px; background: #2d1f18; color: #f6ead4; font-size: 12px; font-weight: 800;
      }
      .dn-pin-pop-body {
        padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; overflow-y: auto;
      }
      .dn-pin-search {
        width: 100%; padding: 6px 9px; border-radius: 5px;
        border: 1px solid rgba(110,82,50,0.45); background: #fffdf8; font-size: 12px; color: #221711;
      }
      .dn-pin-chip-grid {
        display: flex; flex-wrap: wrap; gap: 5px;
      }
      .dn-pin-chip {
        border: 1px solid rgba(110,82,50,0.35); background: #f2e5ce; color: #36241a;
        border-radius: 6px; padding: 4px 8px; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .dn-pin-chip:hover { background: #e6d1ad; }
      .dn-pin-chip.on { background: #7f2929; color: #fff6ea; border-color: #6b1d1d; }
      .dn-pin-sec-lbl {
        font-size: 10px; font-weight: 800; color: #7a5c3d; margin-bottom: 2px;
      }
      .dn-gsearch-wrap {
        position: relative; flex: none; display: flex; align-items: center;
      }
      .dn-gsearch {
        width: 96px; padding: 3px 20px 3px 8px; border-radius: 999px;
        border: 1px solid rgba(184,147,90,0.38); background: rgba(255,250,240,0.1);
        color: #f6ead4; font-size: 10.5px; outline: none;
        transition: width 0.14s ease, border-color 0.14s ease;
      }
      .dn-gsearch::placeholder { color: rgba(230,211,177,0.58); }
      .dn-gsearch:focus { border-color: #e0b97a; background: rgba(255,250,240,0.16); width: 136px; }
      .dn-set-bg {
        position: fixed; inset: 0; z-index: 9992;
        background: rgba(8, 6, 5, 0.56);
        display: none; align-items: center; justify-content: center; padding: 16px;
      }
      .dn-set-bg.show { display: flex; }
      .dn-set-box {
        width: min(380px, 92vw);
        background: #231914; color: #f3e6cf;
        border: 1.5px solid #a8834d; border-radius: 12px;
        box-shadow: 0 22px 54px rgba(0,0,0,0.75);
        padding: 14px 16px; display: flex; flex-direction: column; gap: 10px;
      }
      .dn-set-head {
        display: flex; justify-content: space-between; align-items: center;
        font-size: 13.5px; font-weight: 800; color: #f0d8a3;
        border-bottom: 1px solid rgba(184,147,90,0.28); padding-bottom: 8px;
      }
      .dn-set-sec {
        background: rgba(255,250,240,0.05); border: 1px solid rgba(184,147,90,0.22);
        border-radius: 8px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px;
      }
      .dn-set-sec-title { font-size: 11px; font-weight: 800; color: #dfc084; }
      .dn-set-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 11.5px; }
      .dn-set-btn {
        padding: 5px 10px; border-radius: 6px; border: 1px solid rgba(184,147,90,0.42);
        background: rgba(184,147,90,0.16); color: #f8ecd4; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .dn-set-btn:hover { background: rgba(184,147,90,0.28); }
      .dn-set-btn.danger { border-color: rgba(217,87,87,0.52); background: rgba(150,36,36,0.28); color: #ffd9d9; }
      .dn-set-btn.danger:hover { background: rgba(180,42,42,0.5); }
      .dn-set-sel {
        padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(184,147,90,0.42);
        background: #1a120e; color: #f8ecd4; font-size: 11px; font-weight: 700; outline: none; cursor: pointer;
      }
      .dn-set-ver {
        text-align: right; font-size: 10px; font-weight: 700;
        color: rgba(216,195,159,0.58); letter-spacing: 0.04em; margin-top: 2px;
      }
      .dn-backdrop.dn-compact .dn-card { padding: 5px; }
      .dn-backdrop.dn-compact .dn-cname { font-size: 11.5px; }
      .dn-backdrop.dn-compact .dn-rrow { padding: 4px 7px; font-size: 10.5px; }
      .dn-backdrop.dn-compact .dn-note { font-size: 10.8px; padding: 7px 9px; }
      .dn-backdrop.dn-compact .dn-tline { font-size: 10.2px; padding: 4px 7px; }
      .dn-roster-bar {
        display: flex; align-items: center; gap: 5px; flex-wrap: wrap;
        font-size: 10.5px;
      }
      .dn-rf-chip {
        padding: 2px 7px; border-radius: 999px; border: 1px solid rgba(110,82,50,0.34);
        background: #f2e8d4; color: #4a3525; font-size: 10px; font-weight: 700; cursor: pointer;
      }
      .dn-rf-chip.on { background: #7f2929; border-color: #6b1d1d; color: #fff6e8; }
      .dn-rlist { display: flex; flex-direction: column; gap: 4px; overflow-y: auto; flex: 1; min-height: 0; }
      .dn-rrow {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 6px 8px; border-radius: 6px; cursor: pointer;
        background: #fcf7eb; border: 1px solid rgba(110,82,50,0.24);
        font-size: 11px; color: #2a1e16;
      }
      .dn-rrow:hover { background: #f2e4ca; border-color: rgba(127,41,41,0.45); }
      .dn-rrow.dead { opacity: 0.72; text-decoration: line-through; }
      .dn-rrow-left { display: flex; align-items: center; gap: 6px; min-width: 0; }
      .dn-rrow-num { font-size: 10px; font-weight: 800; color: #7f2929; flex: none; }
      .dn-rrow-name { font-weight: 800; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dn-rrow-role { font-size: 10px; color: #6e5742; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dn-gsearch-clr {
        position: absolute; right: 5px; top: 50%; transform: translateY(-50%);
        border: none; background: transparent; color: #d8c39f; cursor: pointer;
        font-size: 11px; line-height: 1; padding: 0 2px; display: none;
      }
      .dn-gsearch-drop {
        position: absolute; top: calc(100% + 5px); right: 0; width: 250px;
        max-height: 280px; overflow-y: auto; z-index: 9995;
        background: #231914; border: 1px solid #9c7b4d; border-radius: 8px;
        box-shadow: 0 14px 32px rgba(0,0,0,0.65); padding: 4px; display: none;
      }
      .dn-gsearch-drop.show { display: block; }
      .dn-gs-row {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 5px 7px; border-radius: 5px; cursor: pointer; color: #f2e4ca; font-size: 11px;
      }
      .dn-gs-row:hover { background: rgba(184,147,90,0.18); }
      .dn-gs-name { font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .dn-gs-photo-btn {
        flex: none; border: 1px solid rgba(201,158,99,0.45); background: rgba(127,41,41,0.55);
        color: #ffe8c2; font-size: 9.5px; font-weight: 700; padding: 1px 6px; border-radius: 999px; cursor: pointer;
      }
      .dn-gs-photo-btn:hover { background: rgba(165,52,52,0.85); }
      .dn-ph-filter-bar {
        display: flex; align-items: center; justify-content: space-between; gap: 6px;
        padding: 4px 8px; margin-bottom: 6px; border-radius: 5px;
        background: #f3e6cf; border: 1px solid rgba(127,41,41,0.35); font-size: 10.5px; font-weight: 700; color: #5c1e1e;
      }
      .dn-snap-grid {
        display: grid; grid-template-columns: 1fr 1fr; gap: 7px;
        height: 375px; overflow-y: auto; padding-right: 3px; align-content: start;
      }
      .dn-sg-card {
        background: #fcf8ef; border: 1px solid rgba(90,68,45,0.38); border-radius: 5px;
        padding: 4px; display: flex; flex-direction: column; gap: 4px;
        box-shadow: 0 2px 6px rgba(0,0,0,0.12);
      }
      .dn-sg-card.is-cover { border-color: #8b2e2e; box-shadow: 0 0 0 1px #8b2e2e; }
      .dn-sg-thumb {
        position: relative; width: 100%; height: 140px; border-radius: 3px; overflow: hidden;
        background: #231c18; cursor: zoom-in; display: flex; align-items: center; justify-content: center;
        color: #aa9675; font-size: 10px;
      }
      .dn-sg-thumb img {
        width: 100%; height: 100%; object-fit: cover; object-position: center 16%; display: block;
      }
      .dn-sg-foot {
        display: flex; gap: 3px; align-items: center; justify-content: space-between;
      }
      .dn-book-wrap {
        position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0;
      }
      .dn-edge-nav {
        position: absolute; top: 8px; bottom: 8px; z-index: 25;
        width: 34px; border: none; border-radius: 0;
        background: transparent; color: transparent;
        font-size: 0; line-height: 0; cursor: pointer;
        padding: 0; outline: none;
      }
      .dn-edge-nav.left { left: 0; }
      .dn-edge-nav.right { right: 0; }
      .dn-edge-nav:hover { background: transparent; }
      .dn-edge-nav:disabled { cursor: default; pointer-events: none; }
      .dn-cover-stage {
        grid-column: 1 / -1;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        height: 100%; width: 100%; gap: 14px; padding: 20px;
      }
      .dn-cover-btn {
        position: relative;
        width: 290px; height: 478px; max-height: 70vh;
        border: none; padding: 0; background: transparent;
        background-image: url("${COVER_DATA_URL}");
        background-size: contain; background-repeat: no-repeat; background-position: center;
        filter: drop-shadow(0 26px 46px rgba(0,0,0,0.78));
        cursor: pointer;
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        transition: transform 0.18s ease, filter 0.18s ease;
      }
      .dn-cover-btn:hover {
        transform: translateY(-4px) scale(1.018);
        filter: drop-shadow(0 30px 52px rgba(0,0,0,0.88));
      }
      .dn-cover-plate {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        pointer-events: none;
        text-shadow: 0 2px 8px rgba(0,0,0,0.95);
        letter-spacing: 0.12em;
        margin-top: -72px;
        gap: 4px;
      }
      .dn-cover-hint {
        font-size: 12px; font-weight: 600; color: rgba(240, 216, 163, 0.88);
        letter-spacing: 0.04em;
        background: rgba(16, 12, 10, 0.56);
        border: 1px solid rgba(212, 175, 112, 0.34);
        padding: 5px 14px; border-radius: 999px;
      }
      .dn-snap-strip {
        display: flex; gap: 6px; overflow-x: auto; padding-bottom: 2px;
      }
      .dn-snap-item {
        position: relative; width: 68px; height: 86px; flex: none;
        border-radius: 4px; overflow: hidden; border: 1px solid rgba(110,82,50,0.4);
        background: #231c18; cursor: zoom-in;
      }
      .dn-snap-item img { width: 100%; height: 100%; object-fit: cover; object-position: center 18%; display: block; }
      .dn-snap-del {
        position: absolute; top: 2px; right: 2px; width: 16px; height: 16px;
        border: none; border-radius: 50%; background: rgba(20,12,12,0.8); color: #fff;
        font-size: 10px; line-height: 1; cursor: pointer; display: flex; align-items: center; justify-content: center;
      }
      .dn-lightbox {
        position: fixed; inset: 0; z-index: 10000;
        background: rgba(5,5,8,0.88);
        display: none; align-items: center; justify-content: center; padding: 20px; cursor: zoom-out;
      }
      .dn-lightbox.show { display: flex; }
      .dn-lightbox img {
        max-width: 92vw; max-height: 90vh; border-radius: 8px;
        box-shadow: 0 24px 60px rgba(0,0,0,0.85); border: 1.5px solid #9c7b4d;
      }

      /* Character Detail Dossier Spread (restored from v8!) */
      .dn-evid-frame {
        width: 100%; height: 345px;
        background: #231c18; border-radius: 6px; overflow: hidden;
        position: relative; border: 1px solid rgba(82,60,38,0.45);
        box-shadow: 0 8px 20px rgba(0,0,0,0.22);
        display: flex; align-items: center; justify-content: center;
        color: #ccb792; font-size: 28px; font-weight: 800;
      }
      .dn-evid-frame img {
        width: 100%; height: 100%; object-fit: cover; object-position: center 14%; display: block;
      }
      .dn-evid-frame.dead img { filter: grayscale(100%) contrast(1.08) brightness(0.84); }
      .dn-badge {
        padding: 2px 7px; border-radius: 999px; font-size: 10px; font-weight: 800;
      }
      .dn-badge.dead { background: #b82929; color: #fff; }
      .dn-badge.live { background: #2f6941; color: #e9faee; }
      .dn-dname { font-size: 21px; font-weight: 900; color: #221711; margin-bottom: 2px; }
      .dn-dtag { font-size: 11.5px; font-weight: 700; color: #8b2e2e; margin-bottom: 10px; }
      .dn-comment-box {
        background: #f9f3e6;
        border: 1px solid rgba(110,82,50,0.3);
        border-left: 3.5px solid #8c2e2e;
        border-radius: 6px;
        padding: 10px 12px;
        margin-bottom: 9px;
        font-size: 11.8px; line-height: 1.6; color: #2b2119;
      }
      .dn-detail-nav {
        display: flex; justify-content: space-between; gap: 6px;
        margin-top: auto; padding-top: 8px;
        border-top: 1px dashed rgba(110,82,50,0.3);
      }

      .dn-jump-grid {
        display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; margin-bottom: 9px;
      }
      .dn-jump {
        padding: 6px 8px; border-radius: 6px;
        border: 1px solid rgba(110,82,50,0.34);
        background: #f5ebd8; color: #3a2515;
        font-size: 11px; font-weight: 700; cursor: pointer; text-align: left;
      }
      .dn-jump:hover { background: #e8d5b3; }
      .dn-edit-area {
        width: 100%; min-height: 70px; border-radius: 5px;
        border: 1px solid rgba(110,82,50,0.45);
        background: #fffdf7; color: #241b14;
        padding: 6px; font-size: 11px; font-family: inherit;
        resize: vertical; margin-top: 4px;
      }
      .dn-timeline {
        display: flex; flex-direction: column; gap: 5px;
        overflow-y: auto; padding-right: 3px;
      }
      .dn-tline {
        background: #f8f1e2;
        border-left: 3px solid #8a3434;
        padding: 5px 8px; border-radius: 4px;
        font-size: 11px; line-height: 1.48; color: #2f251c;
        display: flex; flex-wrap: wrap; align-items: baseline; gap: 5px;
        word-break: keep-all;
      }
      .dn-tag-date {
        font-size: 10px; font-weight: 800; color: #7e2828;
        background: #eedcc4; padding: 1px 5px; border-radius: 3px; flex: none;
      }
      .dn-ttext { flex: 1; min-width: 140px; }
      .dn-toast {
        position: fixed; left: 50%; bottom: 26px; transform: translateX(-50%);
        padding: 8px 16px; border-radius: 999px;
        background: #1e1815; color: #f6e7cb;
        border: 1px solid #b8935a;
        font-size: 12px; font-weight: 700;
        opacity: 0; pointer-events: none; transition: opacity 0.18s;
        z-index: 9999;
      }
      .dn-toast.show { opacity: 1; }
      .dn-toast.ok { border-color: #6ab578; color: #dff7e3; }
      .dn-toast.err { border-color: #d95757; color: #ffd9d9; }
      @media (max-width: 740px) {
        .dn-book { grid-template-columns: 1fr; gap: 10px; }
        .dn-rings { display: none; }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModalSkeleton() {
    injectModalStyles();
    if (document.getElementById('dn-root')) return;
    const root = document.createElement('div');
    root.id = 'dn-root';
    root.className = 'dn-backdrop';
    root.innerHTML = `
      <div class="dn-shell" role="dialog" aria-label="신도연의 수사 수첩">
        <div class="dn-topbar">
          <div class="dn-brand"><button type="button" class="dn-brand-dot" id="dn-brand-dot" title="클릭하여 수첩 이름 변경"></button><span id="dn-brand-title">신도연의 수사 수첩</span></div>
          <div class="dn-tabs" id="dn-tabs"></div>
          <div class="dn-gsearch-wrap">
            <input type="text" class="dn-gsearch" id="dn-global-search" placeholder="인물 검색 (초성)" autocomplete="off" />
            <button class="dn-gsearch-clr" id="dn-gs-clr" title="검색 지우기">✕</button>
            <div class="dn-gsearch-drop" id="dn-gs-drop"></div>
          </div>
          <div class="dn-actions">
            <button class="dn-act" id="dn-btn-refresh" title="새로고침">↻</button>
            <button class="dn-act" id="dn-btn-settings" title="설정 (이사하기 백업/복원 · 도킹 · 보기 방식)">⚙</button>
            <button class="dn-act" id="dn-btn-min" title="최소화 (사이드 미니 탭으로 접기)">—</button>
            <button class="dn-act close" id="dn-btn-close">닫기 ✕</button>
          </div>
        </div>
        <div class="dn-book-wrap">
          <button class="dn-edge-nav left" id="dn-edge-prev" aria-label="이전 페이지" title="이전 페이지"></button>
          <div class="dn-book" id="dn-book"></div>
          <button class="dn-edge-nav right" id="dn-edge-next" aria-label="다음 페이지" title="다음 페이지"></button>
        </div>
        <div class="dn-foot" id="dn-foot"></div>
      </div>
      <div class="dn-set-bg" id="dn-settings-bg">
        <div class="dn-set-box" role="dialog" aria-label="수첩 설정" style="max-height:86vh;overflow-y:auto;">
          <div class="dn-set-head">
            <span>⚙ 수첩 설정</span>
            <button class="dn-act close" id="dn-set-close" style="padding:2px 8px;">닫기 ✕</button>
          </div>
          <div class="dn-set-sec">
            <div class="dn-set-sec-title">기본 작동</div>
            <div class="dn-set-row">
              <span>수첩 사용 (켜기/끄기)</span>
              <button class="dn-set-btn" id="dn-set-enabled">켜짐</button>
            </div>
            <div class="dn-set-row">
              <span>수첩 돌릴 모델</span>
              <select class="dn-set-sel" id="dn-set-llm">
                <option value="main">메인 모델</option>
                <option value="ax">보조 모델</option>
                <option value="off">끄기</option>
              </select>
            </div>
            <div style="font-size:9.8px;color:#b8a586;line-height:1.35;">※ 끄기: AI 자동 요약·기록 누적만 중단 (검색·앨범·편집·백업은 정상 작동)</div>
          </div>
          <div class="dn-set-sec">
            <div class="dn-set-sec-title">화면 · 도킹 설정</div>
            <div class="dn-set-row">
              <span>기본 대기 형태</span>
              <button class="dn-set-btn" id="dn-set-idle">가죽 표지</button>
            </div>
            <div class="dn-set-row">
              <span>사이드 도킹 방향</span>
              <button class="dn-set-btn" id="dn-set-dock">오른쪽</button>
            </div>
            <div class="dn-set-row">
              <span>글자 크기 · 화면 밀도</span>
              <button class="dn-set-btn" id="dn-set-density">보통</button>
            </div>
            <div class="dn-set-row">
              <span>인물 목록 기본 보기</span>
              <button class="dn-set-btn" id="dn-set-rview">카드 (4명)</button>
            </div>
            <div class="dn-set-row">
              <span>대상 봇 범위</span>
              <button class="dn-set-btn" id="dn-set-bot">지심수배 전용</button>
            </div>
            <div class="dn-set-row">
              <span>표지/미니탭 위치</span>
              <button class="dn-set-btn" id="dn-set-resetpos">기본 위치로 초기화</button>
            </div>
          </div>
          <div class="dn-set-sec">
            <div class="dn-set-sec-title">현장 사진 (앨범)</div>
            <div class="dn-set-row">
              <span>페이지당 표시 장수</span>
              <button class="dn-set-btn" id="dn-set-ppp">8장</button>
            </div>
            <div class="dn-set-row">
              <span>꽂기 완료 사진 숨기기</span>
              <button class="dn-set-btn" id="dn-set-hidepin">OFF</button>
            </div>
          </div>
          <div class="dn-set-sec">
            <div class="dn-set-sec-title">이사하기 (데이터 백업 · 복원)</div>
            <div class="dn-set-row">
              <span>현재 채팅방 기록 저장/불러오기</span>
              <div style="display:flex;gap:5px;">
                <button class="dn-set-btn" id="dn-set-backup">백업 .json</button>
                <button class="dn-set-btn" id="dn-set-restore">복원</button>
              </div>
            </div>
          </div>
          <div class="dn-set-sec">
            <div class="dn-set-sec-title">안전 · 초기화</div>
            <div class="dn-set-row">
              <span>이미지 캐시 비우기</span>
              <button class="dn-set-btn" id="dn-set-clearcache">캐시 비우기</button>
            </div>
            <div class="dn-set-row">
              <span>현재 채팅 수첩 데이터 초기화</span>
              <button class="dn-set-btn danger" id="dn-set-wipedata">초기화</button>
            </div>
          </div>
          <div class="dn-set-ver">${PLUGIN_VERSION}</div>
        </div>
      </div>
      <div class="dn-toast" id="dn-toast"></div>
      <div class="dn-lightbox" id="dn-lightbox"><img id="dn-lightbox-img" alt="확대 사진" /></div>
    `;
    document.body.appendChild(root);

    root.addEventListener('click', (e) => {
      if (e.target === root) closeNotebook();
    });
    const lb = document.getElementById('dn-lightbox');
    lb.addEventListener('click', () => { lightboxUrl = ''; lb.classList.remove('show'); });
    const syncBrandTitle = () => {
      const el = document.getElementById('dn-brand-title');
      if (el) el.textContent = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
    };
    syncBrandTitle();
    document.getElementById('dn-brand-dot').addEventListener('click', async () => {
      const cur = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
      const next = prompt('새 수첩 제목을 입력하세요 (비우면 기본값으로 복귀):', cur);
      if (next === null) return;
      prefs.customTitle = next.trim();
      await savePrefs();
      syncBrandTitle();
      hudBodySig = '';
      await renderHud();
      toast('수첩 제목을 변경했어요.', 'ok');
    });
    const setBg = document.getElementById('dn-settings-bg');
    const applyDensityClass = () => {
      root.classList.toggle('dn-compact', prefs.density === 'compact');
    };
    applyDensityClass();
    const syncSetLabels = () => {
      document.getElementById('dn-set-enabled').textContent = prefs.enabled === false ? '꺼짐' : '켜짐';
      document.getElementById('dn-set-llm').value = prefs.llmMode || 'ax';
      document.getElementById('dn-set-idle').textContent = prefs.idleStyle === 'tab' ? '사이드 미니 탭' : '가죽 표지';
      document.getElementById('dn-set-dock').textContent = prefs.dock === 'left' ? '왼쪽' : '오른쪽';
      document.getElementById('dn-set-density').textContent = prefs.density === 'compact' ? '작게' : '보통';
      document.getElementById('dn-set-rview').textContent = prefs.rosterView === 'list' ? '목록 (16명)' : '카드 (4명)';
      document.getElementById('dn-set-bot').textContent = prefs.onlyTargetBot ? '지심수배 전용' : '모든 봇';
      document.getElementById('dn-set-ppp').textContent = (Number(prefs.photosPerPage) === 12 ? '12장' : '8장');
      document.getElementById('dn-set-hidepin').textContent = prefs.hidePinnedPhotos ? 'ON' : 'OFF';
    };
    document.getElementById('dn-btn-settings').addEventListener('click', () => {
      syncSetLabels();
      setBg.classList.add('show');
    });
    document.getElementById('dn-set-close').addEventListener('click', () => setBg.classList.remove('show'));
    setBg.addEventListener('click', (e) => { if (e.target === setBg) setBg.classList.remove('show'); });
    document.getElementById('dn-set-enabled').addEventListener('click', async () => {
      prefs.enabled = prefs.enabled === false ? true : false;
      await savePrefs();
      syncSetLabels();
      hudBodySig = '';
      await renderHud();
      toast(prefs.enabled ? '수첩을 켰어요.' : '수첩 HUD를 껐어요. (상단 메뉴에서 다시 열 수 있어요)', 'ok');
    });
    document.getElementById('dn-set-llm').addEventListener('change', async (e) => {
      const m = e.target.value;
      prefs.llmMode = m;
      await savePrefs();
      try {
        await writeNotebookVars({ notebook_llm_mode: m }, false, true);
      } catch { /* ignore if no chat */ }
      const label = m === 'main' ? '메인 모델' : m === 'off' ? '끄기' : '보조 모델';
      toast('수첩 자동 기록 모델: ' + label, 'ok');
    });
    document.getElementById('dn-set-idle').addEventListener('click', async () => {
      prefs.idleStyle = prefs.idleStyle === 'tab' ? 'cover' : 'tab';
      await savePrefs();
      syncSetLabels();
      hudBodySig = '';
      await renderHud();
      toast('기본 대기 형태: ' + (prefs.idleStyle === 'tab' ? '사이드 미니 탭' : '가죽 표지'), 'ok');
    });
    document.getElementById('dn-set-density').addEventListener('click', async () => {
      prefs.density = prefs.density === 'compact' ? 'normal' : 'compact';
      await savePrefs();
      applyDensityClass();
      syncSetLabels();
      toast('화면 밀도: ' + (prefs.density === 'compact' ? '작게' : '보통'), 'ok');
    });
    document.getElementById('dn-set-ppp').addEventListener('click', async () => {
      prefs.photosPerPage = Number(prefs.photosPerPage) === 12 ? 8 : 12;
      photoPage = 0;
      await savePrefs();
      syncSetLabels();
      if (activeSpread === 'photos' && !detailCharName) await renderModalContent();
    });
    document.getElementById('dn-set-hidepin').addEventListener('click', async () => {
      prefs.hidePinnedPhotos = !prefs.hidePinnedPhotos;
      photoPage = 0;
      await savePrefs();
      syncSetLabels();
      if (activeSpread === 'photos' && !detailCharName) await renderModalContent();
    });
    document.getElementById('dn-set-clearcache').addEventListener('click', async () => {
      assetUrlCache.clear();
      inlayUrlCache.clear();
      toast('이미지 캐시를 비웠어요.', 'ok');
      await renderModalContent();
    });
    document.getElementById('dn-set-wipedata').addEventListener('click', async () => {
      if (!confirm('현재 채팅방의 수첩 기록(메모·사망·사진 꽂기·대표 지정)을 모두 초기화할까요?')) return;
      if (!confirm('정말 초기화할까요? 되돌리려면 백업 .json 파일이 필요해요.')) return;
      try {
        await writeNotebookVars({ notebook_llm_mode: prefs.llmMode || 'ax' }, true, false);
        toast('현재 채팅방 수첩 데이터를 초기화했어요.', 'ok');
      } catch (err) {
        toast('초기화 실패: ' + (err && err.message ? err.message : String(err)), 'err');
      }
    });
    document.getElementById('dn-set-backup').addEventListener('click', downloadBackup);
    document.getElementById('dn-set-restore').addEventListener('click', triggerRestore);
    document.getElementById('dn-set-dock').addEventListener('click', async () => {
      prefs.customPos = null;
      prefs.dock = prefs.dock === 'left' ? 'right' : 'left';
      await savePrefs();
      syncSetLabels();
      hudBodySig = '';
      await renderHud();
      toast('도킹 방향을 ' + (prefs.dock === 'left' ? '왼쪽' : '오른쪽') + '으로 바꿨어요.', 'ok');
    });
    document.getElementById('dn-set-rview').addEventListener('click', async () => {
      prefs.rosterView = prefs.rosterView === 'list' ? 'card' : 'list';
      rosterPage = 0;
      await savePrefs();
      syncSetLabels();
      if (activeSpread === 'roster' && !detailCharName) await renderModalContent();
    });
    document.getElementById('dn-set-bot').addEventListener('click', async () => {
      prefs.onlyTargetBot = !prefs.onlyTargetBot;
      await savePrefs();
      syncSetLabels();
      hudBodySig = '';
      await updateHudVisibility();
      await renderHud();
    });
    document.getElementById('dn-set-resetpos').addEventListener('click', async () => {
      prefs.customPos = null;
      prefs.top = DEFAULT_PREFS.top;
      await savePrefs();
      hudBodySig = '';
      await renderHud();
      toast('위치를 기본 자리로 되돌렸어요.', 'ok');
    });
    document.getElementById('dn-btn-min').addEventListener('click', minimizeNotebook);
    document.getElementById('dn-btn-close').addEventListener('click', closeNotebook);
    document.getElementById('dn-btn-refresh').addEventListener('click', async () => {
      lastMsgHash = '';
      await syncData(true);
      toast('최신 채팅 기록과 동기화했어요.', 'ok');
    });
    const edgeStep = (delta) => {
      if (!detailCharName && activeSpread === 'roster') {
        const list = ROSTER.filter((r) => rosterFilter === 'alive' ? !isDead(r.name) : rosterFilter === 'dead' ? isDead(r.name) : true);
        const per = prefs.rosterView === 'list' ? 16 : 4;
        const tot = Math.max(1, Math.ceil(list.length / per));
        const nxt = rosterPage + delta;
        if (nxt >= 0 && nxt < tot) {
          rosterPage = nxt;
          lastFlipDir = delta >= 0 ? 'next' : 'prev';
          renderModalContent();
          return;
        }
      }
      if (!detailCharName && activeSpread === 'photos') {
        const pp = Number(prefs.photosPerPage) === 12 ? 12 : 8;
        let filteredPhotos = photoFilterChar
          ? chatPhotos.filter((p) => pinnedPhotosOf(photoFilterChar).some((s) => s.key === p.key))
          : chatPhotos;
        if (prefs.hidePinnedPhotos && !photoFilterChar) {
          filteredPhotos = filteredPhotos.filter((p) => pinnedOwnersOf(p.key).length === 0);
        }
        const totalPages = Math.max(1, Math.ceil(filteredPhotos.length / pp));
        const nextP = photoPage + delta;
        if (nextP >= 0 && nextP < totalPages) {
          photoPage = nextP;
          lastFlipDir = delta >= 0 ? 'next' : 'prev';
          renderModalContent();
        }
        return;
      }
      stepSpread(delta);
    };
    document.getElementById('dn-edge-prev').addEventListener('click', () => edgeStep(-1));
    document.getElementById('dn-edge-next').addEventListener('click', () => edgeStep(1));

    const gsInp = document.getElementById('dn-global-search');
    const gsClr = document.getElementById('dn-gs-clr');
    const gsDrop = document.getElementById('dn-gs-drop');
    const renderGsDrop = () => {
      const q = (gsInp.value || '').trim();
      globalSearchQuery = q;
      gsClr.style.display = q ? 'block' : 'none';
      if (!q) { gsDrop.classList.remove('show'); gsDrop.innerHTML = ''; return; }
      const matches = ROSTER.filter((r) => matchesCharQuery(r, q)).slice(0, 12);
      if (!matches.length) {
        gsDrop.innerHTML = '<div style="padding:7px;font-size:10.5px;color:#b8a382;">일치하는 인물이 없어요.</div>';
        gsDrop.classList.add('show');
        return;
      }
      gsDrop.innerHTML = matches.map((r) => {
        const cnt = pinnedPhotosOf(r.name).length;
        return `
          <div class="dn-gs-row" data-gs-open="${esc(r.name)}">
            <span class="dn-gs-name">${esc(r.num)} ${esc(r.name)}</span>
            <button class="dn-gs-photo-btn" data-gs-photo="${esc(r.name)}" title="현장 사진에서 이 인물만 보기">사진 ${cnt}</button>
          </div>
        `;
      }).join('');
      gsDrop.classList.add('show');
      gsDrop.querySelectorAll('[data-gs-open]').forEach((row) => {
        row.addEventListener('click', (e) => {
          if (e.target && e.target.closest && e.target.closest('[data-gs-photo]')) return;
          const nm = row.getAttribute('data-gs-open');
          gsDrop.classList.remove('show');
          lastFlipDir = 'open';
          detailCharName = nm;
          detailSnapMode = false;
          editingChar = null;
          activeSpread = findSpreadForChar(nm);
          renderModalContent();
        });
      });
      gsDrop.querySelectorAll('[data-gs-photo]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const nm = btn.getAttribute('data-gs-photo');
          gsDrop.classList.remove('show');
          photoFilterChar = nm;
          photoPage = 0;
          lastFlipDir = 'open';
          detailCharName = null;
          activeSpread = 'photos';
          renderModalContent();
        });
      });
    };
    gsInp.addEventListener('input', renderGsDrop);
    gsInp.addEventListener('focus', () => { if (gsInp.value.trim()) renderGsDrop(); });
    gsInp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = (gsInp.value || '').trim();
        const first = q ? ROSTER.find((r) => matchesCharQuery(r, q)) : null;
        if (!first) return;
        gsDrop.classList.remove('show');
        if (activeSpread === 'photos' && !detailCharName) {
          photoFilterChar = first.name;
          photoPage = 0;
          renderModalContent();
        } else {
          lastFlipDir = 'open';
          detailCharName = first.name;
          detailSnapMode = false;
          editingChar = null;
          activeSpread = findSpreadForChar(first.name);
          renderModalContent();
        }
      }
    });
    gsClr.addEventListener('click', () => {
      gsInp.value = '';
      globalSearchQuery = '';
      gsClr.style.display = 'none';
      gsDrop.classList.remove('show');
      if (activeSpread === 'photos' && photoFilterChar) {
        photoFilterChar = null;
        photoPage = 0;
        renderModalContent();
      }
    });
    root.addEventListener('click', (e) => {
      if (e.target && e.target.closest && e.target.closest('.dn-gsearch-wrap')) return;
      gsDrop.classList.remove('show');
    });
  }

  function renderTabs() {
    const box = document.getElementById('dn-tabs');
    if (!box) return;
    box.innerHTML = SECTION_SPREADS.map((s) => {
      const lbl = s.key === 'roster' ? ('인물 ' + ROSTER.length) : s.label;
      return `<button class="dn-tab ${!detailCharName && activeSpread === s.key ? 'active' : ''}" data-sp="${s.key}">${esc(lbl)}</button>`;
    }).join('');
    box.querySelectorAll('.dn-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextKey = btn.getAttribute('data-sp') || 'overview';
        const curIdx = SECTION_SPREADS.findIndex((s) => s.key === activeSpread);
        const nxtIdx = SECTION_SPREADS.findIndex((s) => s.key === nextKey);
        lastFlipDir = detailCharName ? 'open' : (nxtIdx >= curIdx ? 'next' : 'prev');
        detailCharName = null;
        activeSpread = nextKey;
        editingChar = null;
        editingGlobal = false;
        renderModalContent();
      });
    });
  }

  function applyFlipAnim(book) {
    if (!book || !lastFlipDir) return;
    const dir = lastFlipDir;
    lastFlipDir = null;
    book.classList.remove('flip-next', 'flip-prev', 'flip-open');
    void book.offsetWidth; // reflow to restart animation cleanly
    book.classList.add('flip-' + dir);
  }

  function renderFooterNav(prevLabel, nextLabel, midText, onPrev, onNext, onMid = null) {
    const foot = document.getElementById('dn-foot');
    if (!foot) return;
    const midHtml = onMid
      ? `<button class="dn-fbtn mid" id="dn-foot-mid">${esc(midText)}</button>`
      : `<div class="dn-fmid">${esc(midText)}</div>`;
    foot.innerHTML = `
      <button class="dn-fbtn prev" id="dn-foot-prev">◀ ${esc(prevLabel)}</button>
      ${midHtml}
      <button class="dn-fbtn next" id="dn-foot-next">${esc(nextLabel)} ▶</button>
    `;
    document.getElementById('dn-foot-prev').addEventListener('click', onPrev);
    document.getElementById('dn-foot-next').addEventListener('click', onNext);
    if (onMid) {
      document.getElementById('dn-foot-mid').addEventListener('click', onMid);
    }
  }

  function stepSpread(delta) {
    if (detailCharName) {
      const idx = ROSTER.findIndex((x) => x.name === detailCharName);
      if (idx === -1) return;
      const target = ROSTER[(idx + delta + ROSTER.length) % ROSTER.length];
      detailCharName = target.name;
      editingChar = null;
      lastFlipDir = delta >= 0 ? 'next' : 'prev';
      renderModalContent();
      return;
    }
    const idx = SECTION_SPREADS.findIndex((s) => s.key === activeSpread);
    const cur = idx === -1 ? 0 : idx;
    const target = SECTION_SPREADS[(cur + delta + SECTION_SPREADS.length) % SECTION_SPREADS.length];
    activeSpread = target.key;
    editingGlobal = false;
    lastFlipDir = delta >= 0 ? 'next' : 'prev';
    renderModalContent();
  }

  function syncAssetUrl(name) {
    const k = normAssetKey(name);
    return k && assetUrlCache.has(k) ? assetUrlCache.get(k) : '';
  }

  function syncPhotoUrl(purl, inlayId) {
    if (purl) return purl;
    if (inlayId && inlayUrlCache.has(inlayId)) return inlayUrlCache.get(inlayId);
    return '';
  }

  function assetImgHtml(assetName, alt, fbText) {
    const cached = syncAssetUrl(assetName);
    if (cached) {
      return `<img src="${esc(cached)}" data-asset-ready="1" alt="${esc(alt)}" style="display:block;" /><span class="dn-fb dn-pfb" style="display:none;">${esc(fbText || '')}</span>`;
    }
    return `<img data-asset="${esc(assetName)}" alt="${esc(alt)}" style="display:none;" /><span class="dn-fb dn-pfb">${esc(fbText || '')}</span>`;
  }

  function photoImgHtml(purl, inlayId, alt, fbText) {
    const cached = syncPhotoUrl(purl, inlayId);
    if (cached) {
      return `<img src="${esc(cached)}" data-photo-ready="1" data-inlay="${esc(inlayId || '')}" alt="${esc(alt)}" style="display:block;" /><span class="dn-fb dn-pfb" style="display:none;">${esc(fbText || '')}</span>`;
    }
    return `<img data-purl="${esc(purl || '')}" data-inlay="${esc(inlayId || '')}" alt="${esc(alt)}" style="display:none;" /><span class="dn-fb dn-pfb">${esc(fbText || '')}</span>`;
  }

  async function hydrateImages(container) {
    const imgs = container.querySelectorAll('img[data-asset]:not([data-asset-ready])');
    for (const img of imgs) {
      const name = img.getAttribute('data-asset');
      if (!name) continue;
      const url = await resolveAssetUrl(name);
      if (url && img.isConnected) {
        img.src = url;
        img.style.display = 'block';
        const fb = img.parentElement && img.parentElement.querySelector('.dn-fb');
        if (fb) fb.style.display = 'none';
      }
    }
    const pImgs = container.querySelectorAll('img[data-inlay], img[data-purl]');
    for (const img of pImgs) {
      const purl = img.getAttribute('data-purl') || '';
      const inlayId = img.getAttribute('data-inlay') || '';
      const showLoaded = (u) => {
        if (!u || !img.isConnected) return;
        img.src = u;
        img.style.display = 'block';
        const fb = img.parentElement && img.parentElement.querySelector('.dn-pfb');
        if (fb) fb.style.display = 'none';
      };
      img.addEventListener('error', async () => {
        if (inlayId && !img.getAttribute('data-tried-inlay')) {
          img.setAttribute('data-tried-inlay', '1');
          const u = await resolveInlayUrl(inlayId);
          if (u) showLoaded(u);
        }
      });
      if (img.getAttribute('data-photo-ready')) continue;
      if (purl) {
        showLoaded(purl);
      } else if (inlayId) {
        const u = await resolveInlayUrl(inlayId);
        if (u) showLoaded(u);
      }
    }
    container.querySelectorAll('[data-zoom]').forEach((el) => {
      el.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('.dn-snap-del')) return;
        const img = el.querySelector('img');
        if (!img || !img.src) return;
        const lb = document.getElementById('dn-lightbox');
        const li = document.getElementById('dn-lightbox-img');
        if (lb && li) {
          lightboxUrl = img.src;
          li.src = img.src;
          lb.classList.add('show');
        }
      });
    });
  }

  function polaroidCardHtml(r) {
    const dead = isDead(r.name);
    const ability = varOf('ability_' + r.name);
    const memo = varOf('memo_' + r.name);
    const cov = coverPhotoOf(r.name);
    const imgHtml = cov
      ? photoImgHtml(cov.url || '', cov.inlayId || '', r.name, r.name.slice(0, 1))
      : assetImgHtml(r.asset, r.name, r.name.slice(0, 1));
    return `
      <div class="dn-card ${dead ? 'dead' : ''}" data-open-dossier="${esc(r.name)}">
        <div class="dn-photo">
          ${imgHtml}
          ${cov ? '<span class="dn-pol-star" title="사용자 지정 대표 이미지">★</span>' : ''}
          ${dead ? '<div class="dn-stamp">ELIMINATED · 사망</div>' : ''}
          <span class="dn-pol-no">${esc(r.num)}</span>
        </div>
        <div class="dn-cname">
          <span>${esc(r.name)}</span>
          <span class="dn-ctag">${dead ? '사망 확인' : '추적 중'}</span>
        </div>
        <div class="dn-crole"><b>능력</b> ${esc(ability || r.ability || '미확인')}</div>
        <div class="dn-cpreview"><div class="dn-cpreview-txt">${esc(memo ? memo : (r.comment || r.charge))}</div></div>
        <div class="dn-card-hint">클릭하여 상세 수사 기록 보기 ▸</div>
      </div>
    `;
  }

  function ringsHtml() {
    return '<div class="dn-rings">' + '<div class="dn-ring"></div>'.repeat(7) + '</div>';
  }

  async function renderDetailSpread(book, name) {
    const idx = ROSTER.findIndex((x) => x.name === name);
    if (idx === -1) { detailCharName = null; await renderModalContent(); return; }
    const r = ROSTER[idx];
    const prev = ROSTER[(idx - 1 + ROSTER.length) % ROSTER.length];
    const next = ROSTER[(idx + 1) % ROSTER.length];
    const dead = isDead(r.name);
    const ability = varOf('ability_' + r.name);
    const memo = varOf('memo_' + r.name);
    const memoLines = splitLines(memo);
    const snaps = pinnedPhotosOf(r.name);
    const cov = coverPhotoOf(r.name);

    if (detailSnapChar !== r.name) { detailSnapChar = r.name; detailSnapMode = false; }

    // Keep gallery card order fixed (never reorder/jump when switching cover!)
    const covKey = cov ? String(cov.key) : '';
    const galleryItems = [{ type: 'base', key: '__base__', asset: r.asset, isCover: !covKey }];
    let covFoundInSnaps = false;
    for (const s of snaps) {
      const isCov = covKey && String(s.key) === covKey;
      if (isCov) covFoundInSnaps = true;
      galleryItems.push({
        type: 'snap',
        key: s.key,
        url: s.url || '',
        inlayId: s.inlayId || '',
        date: s.date || '',
        isCover: Boolean(isCov),
      });
    }
    if (covKey && !covFoundInSnaps) {
      galleryItems.push({
        type: 'cover',
        key: cov.key,
        url: cov.url || '',
        inlayId: cov.inlayId || '',
        date: cov.date || '',
        isCover: true,
      });
    }

    const backSpread = findSpreadForChar(r.name);
    const backLabel = (SECTION_SPREADS.find((s) => s.key === backSpread) || {}).label || '목록';
    const goBack = () => {
      lastFlipDir = 'prev'; detailCharName = null; detailSnapChar = null; detailSnapMode = false; editingChar = null; activeSpread = backSpread; renderModalContent();
    };

    const mainImgHtml = cov
      ? photoImgHtml(cov.url || '', cov.inlayId || '', r.name + ' 대표 이미지', r.name.slice(0, 1))
      : assetImgHtml(r.asset, r.name, r.name.slice(0, 1));

    const leftBodyHtml = detailSnapMode ? `
      <div class="dn-snap-grid">
        ${galleryItems.map((it, gi) => {
          const isPinnedIt = it.type !== 'base' && snaps.some((s) => s.key === it.key);
          const thumbImg = it.type === 'base'
            ? assetImgHtml(it.asset, '기본 초상화', '기본')
            : photoImgHtml(it.url || '', it.inlayId || '', '스냅샷', '로딩');
          return `
            <div class="dn-sg-card ${it.isCover ? 'is-cover' : ''}" data-sg-card="${gi}">
              <div class="dn-sg-thumb" data-zoom="1" title="클릭하여 크게 보기">
                ${thumbImg}
                ${it.isCover ? '<span class="dn-pol-star">★ 대표</span>' : (it.type === 'base' ? '<span class="dn-pol-no" style="left:5px;right:auto;top:5px;">기본</span>' : '')}
              </div>
              <div class="dn-sg-foot">
                ${it.isCover
                  ? '<span style="font-size:9.5px;font-weight:800;color:#7f2929;">현재 대표</span>'
                  : (it.type === 'base'
                    ? '<button class="dn-mini-btn" data-sg-reset="1">기본으로</button>'
                    : `<button class="dn-mini-btn star-btn" style="background:#7f2929;color:#fff5e2;border-color:#6b1d1d;" data-sg-cover="${gi}">★ 대표</button>`)}
                ${isPinnedIt ? `<button class="dn-mini-btn" data-sg-unpin="${esc(it.key)}" title="스냅샷 해제">✕</button>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="dn-evid-frame ${dead ? 'dead' : ''} can-flip" id="dn-evid-toggle" style="height:375px;" title="클릭하여 스냅샷 목록 펼치기">
        ${mainImgHtml}
        <span class="dn-slide-badge">${cov ? '★ 대표 · ' : ''}스냅샷 ${snaps.length}장 · 클릭 펼치기</span>
        <button class="dn-slide-zoom" id="dn-evid-zoom" title="사진 확대">🔍</button>
        ${dead ? '<div class="dn-stamp">ELIMINATED · 사망 확인</div>' : ''}
      </div>
    `;

    book.innerHTML = `
      <div class="dn-page">
        <div class="dn-page-top">
          <span style="display:flex;align-items:center;gap:6px;">
            <button class="dn-mini-btn" id="dn-d-back-top" style="padding:1px 6px;">↩ 목록</button>
            ${detailSnapMode
              ? '<button class="dn-mini-btn" id="dn-snap-close" style="padding:1px 6px;background:#7f2929;color:#fff5e2;border-color:#6b1d1d;">↩ 대표 이미지로</button>'
              : `<span>CASE NO. ${esc(r.num.replace('#', ''))}</span>`}
          </span>
          <span class="dn-badge ${dead ? 'dead' : 'live'}">${dead ? '사망 확인' : '추적 중'}</span>
        </div>
        ${leftBodyHtml}
        <div style="margin-top:9px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-size:13.5px;font-weight:800;color:#2b1e15;">${esc(r.name)}</div>
            <div style="font-size:10.5px;color:#6d5540;">${esc(r.section)}</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button class="dn-mini-btn" id="dn-d-go-photos" title="현장 사진에서 이 인물만 보기">사진(${snaps.length})</button>
            <button class="dn-mini-btn ${dead ? '' : 'dead-btn'}" id="dn-d-toggle-dead">${dead ? '생존으로 변경' : '사망 처리'}</button>
          </div>
        </div>
      </div>
      ${ringsHtml()}
      <div class="dn-page">
        <div class="dn-page-top"><span>신도연의 수사 기록</span><span>FILE ${esc(r.num.replace('#', ''))}</span></div>
        <div class="dn-dname">${esc(r.name)}</div>
        <div class="dn-dtag">${esc(r.tag || r.section)}</div>
        <div class="dn-note">
          <div class="dn-kv-row"><b>혐의</b><span>${esc(r.charge)}</span></div>
          <div class="dn-kv-row" style="margin-bottom:0;"><b>능력</b><span>${esc(ability || r.ability || '미확인')}</span></div>
        </div>
        <div class="dn-comment-box">
          <div class="dn-note-title">신도연 코멘트</div>
          <div>${esc(r.comment || '작성된 초기 코멘트가 없습니다.')}</div>
        </div>
        <div class="dn-note" style="flex:1;overflow-y:auto;margin-bottom:0;">
          <div class="dn-note-title">
            <span>추가 수사 기록 (memo_${esc(r.name)})</span>
            <button class="dn-mini-btn" id="dn-d-edit">${editingChar === r.name ? '닫기' : '편집'}</button>
          </div>
          ${editingChar === r.name ? `
            <textarea class="dn-edit-area" id="dn-ed-memo" placeholder="인물 메모 (줄바꿈 구분)">${esc(memo)}</textarea>
            <input type="text" id="dn-ed-abil" value="${esc(ability)}" placeholder="확인된 능력 덮어쓰기 (선택)"
              style="width:100%;margin-top:5px;padding:5px 7px;border-radius:4px;border:1px solid rgba(110,82,50,0.45);font-size:11px;" />
            <div style="display:flex;gap:5px;margin-top:6px;">
              <button class="dn-mini-btn" id="dn-save-char">저장</button>
              <button class="dn-mini-btn" id="dn-cancel-char">취소</button>
            </div>
          ` : (memoLines.length
            ? `<div class="dn-timeline">${memoLines.map(formatNoteLineHtml).join('')}</div>`
            : '<div style="color:#7d6b57;font-size:11px;">아직 추가 기록이 없습니다. 보조모델이 자동으로 기록하거나 우측 상단 <b>편집</b> 버튼으로 직접 적을 수 있어요.</div>')}
        </div>
      </div>
    `;

    document.getElementById('dn-d-back-top').addEventListener('click', goBack);
    const goPhotosBtn = document.getElementById('dn-d-go-photos');
    if (goPhotosBtn) {
      goPhotosBtn.addEventListener('click', () => {
        photoFilterChar = r.name;
        photoPage = 0;
        lastFlipDir = 'open';
        detailCharName = null;
        activeSpread = 'photos';
        renderModalContent();
      });
    }
    const togBox = document.getElementById('dn-evid-toggle');
    if (togBox) {
      togBox.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('.dn-slide-zoom')) return;
        detailSnapMode = true;
        renderModalContent();
      });
    }
    const closeSnapBtn = document.getElementById('dn-snap-close');
    if (closeSnapBtn) {
      closeSnapBtn.addEventListener('click', () => { detailSnapMode = false; renderModalContent(); });
    }
    const zoomBtn = document.getElementById('dn-evid-zoom');
    if (zoomBtn) {
      zoomBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const img = togBox && togBox.querySelector('img');
        if (!img || !img.src) return;
        const lb = document.getElementById('dn-lightbox');
        const li = document.getElementById('dn-lightbox-img');
        if (lb && li) { lightboxUrl = img.src; li.src = img.src; lb.classList.add('show'); }
      });
    }
    const refreshSgHighlightInPlace = () => {
      const curCov = coverPhotoOf(r.name);
      const curCovKey = curCov ? String(curCov.key) : '';
      book.querySelectorAll('[data-sg-card]').forEach((card) => {
        const gi = Number(card.getAttribute('data-sg-card'));
        const it = galleryItems[gi];
        if (!it) return;
        const isNowCov = it.type === 'base' ? !curCovKey : (curCovKey && String(it.key) === curCovKey);
        it.isCover = Boolean(isNowCov);
        card.classList.toggle('is-cover', Boolean(isNowCov));
        const th = card.querySelector('.dn-sg-thumb');
        if (th) {
          const oldBadge = th.querySelector('.dn-pol-star, .dn-pol-no');
          if (oldBadge) oldBadge.remove();
          if (isNowCov) {
            const sp = document.createElement('span');
            sp.className = 'dn-pol-star';
            sp.textContent = '★ 대표';
            th.appendChild(sp);
          } else if (it.type === 'base') {
            const sp = document.createElement('span');
            sp.className = 'dn-pol-no';
            sp.style.cssText = 'left:5px;right:auto;top:5px;';
            sp.textContent = '기본';
            th.appendChild(sp);
          }
        }
        const foot = card.querySelector('.dn-sg-foot');
        if (foot) {
          const unpinEl = foot.querySelector('[data-sg-unpin]');
          const keepUnpin = unpinEl ? unpinEl.outerHTML : '';
          foot.innerHTML = (isNowCov
            ? '<span style="font-size:9.5px;font-weight:800;color:#7f2929;">현재 대표</span>'
            : (it.type === 'base'
              ? '<button class="dn-mini-btn" data-sg-reset="1">기본으로</button>'
              : `<button class="dn-mini-btn star-btn" style="background:#7f2929;color:#fff5e2;border-color:#6b1d1d;" data-sg-cover="${gi}">★ 대표</button>`)) + keepUnpin;
          bindSgFoot(foot);
        }
      });
    };
    const bindSgFoot = (scope) => {
      scope.querySelectorAll('[data-sg-cover]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const it = galleryItems[Number(btn.getAttribute('data-sg-cover'))];
          if (!it || it.type === 'base') return;
          btn.disabled = true;
          try { await setCoverPhoto(r.name, it, true); refreshSgHighlightInPlace(); }
          finally { btn.disabled = false; }
        });
      });
      scope.querySelectorAll('[data-sg-reset]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          btn.disabled = true;
          try { await setCoverPhoto(r.name, null, true); refreshSgHighlightInPlace(); }
          finally { btn.disabled = false; }
        });
      });
      scope.querySelectorAll('[data-sg-unpin]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          await unpinPhotoFromChar(r.name, btn.getAttribute('data-sg-unpin'));
        });
      });
    };
    bindSgFoot(book);
    document.getElementById('dn-d-toggle-dead').addEventListener('click', async () => {
      const nextDead = !isDead(r.name);
      await writeNotebookVars({ ['status_' + r.name]: nextDead ? 'dead' : 'alive' }, false, true);
      const badge = book.querySelector('.dn-badge');
      if (badge) { badge.className = 'dn-badge ' + (nextDead ? 'dead' : 'live'); badge.textContent = nextDead ? '사망 확인' : '추적 중'; }
      const dBtn = document.getElementById('dn-d-toggle-dead');
      if (dBtn) { dBtn.className = 'dn-mini-btn ' + (nextDead ? '' : 'dead-btn'); dBtn.textContent = nextDead ? '생존으로 변경' : '사망 처리'; }
      const fr = document.getElementById('dn-evid-toggle');
      if (fr) {
        fr.classList.toggle('dead', nextDead);
        const oldSt = fr.querySelector('.dn-stamp');
        if (nextDead && !oldSt) { const st = document.createElement('div'); st.className = 'dn-stamp'; st.textContent = 'ELIMINATED · 사망 확인'; fr.appendChild(st); }
        else if (!nextDead && oldSt) oldSt.remove();
      }
      toast(r.name + ' 상태: ' + (nextDead ? '사망 확인' : '생존'), 'ok');
    });
    document.getElementById('dn-d-edit').addEventListener('click', () => {
      editingChar = editingChar === r.name ? null : r.name;
      renderModalContent();
    });
    const sv = document.getElementById('dn-save-char');
    if (sv) sv.addEventListener('click', async () => {
      const mVal = document.getElementById('dn-ed-memo').value;
      const aVal = document.getElementById('dn-ed-abil').value;
      editingChar = null;
      await writeNotebookVars({ ['memo_' + r.name]: mVal, ['ability_' + r.name]: aVal });
      toast(r.name + ' 수사 기록 저장 완료!', 'ok');
    });
    const cv = document.getElementById('dn-cancel-char');
    if (cv) cv.addEventListener('click', () => { editingChar = null; renderModalContent(); });

    renderFooterNav(
      prev.name,
      next.name,
      '↩ 목록으로 (' + backLabel + ')',
      () => stepSpread(-1),
      () => stepSpread(1),
      goBack
    );
    applyFlipAnim(book);
    await hydrateImages(book);
  }

  async function renderModalContent() {
    ensureModalSkeleton();
    renderTabs();
    const book = document.getElementById('dn-book');
    if (!book) return;

    const edgePrev = document.getElementById('dn-edge-prev');
    const edgeNext = document.getElementById('dn-edge-next');
    if (edgePrev) edgePrev.disabled = false;
    if (edgeNext) edgeNext.disabled = false;

    if (detailCharName) {
      await renderDetailSpread(book, detailCharName);
      return;
    }

    const spIdx = Math.max(0, SECTION_SPREADS.findIndex((s) => s.key === activeSpread));
    const sp = SECTION_SPREADS[spIdx] || SECTION_SPREADS[0];
    const prevSp = SECTION_SPREADS[(spIdx - 1 + SECTION_SPREADS.length) % SECTION_SPREADS.length];
    const nextSp = SECTION_SPREADS[(spIdx + 1) % SECTION_SPREADS.length];
    const setSpreadFooter = () => renderFooterNav(
      prevSp.label,
      nextSp.label,
      'PAGE ' + String(spIdx + 1).padStart(2, '0') + ' / ' + SECTION_SPREADS.length + '  ·  ' + sp.label,
      () => stepSpread(-1),
      () => stepSpread(1)
    );
    const deadCount = ROSTER.filter((r) => isDead(r.name)).length;

    if (sp.kind === 'overview') {
      const worldMemo = varOf('world_memo');
      const worldLines = splitLines(worldMemo);
      const archiveWorldLatest = latestLine(varOf('archive_world'));
      const canonLines = splitLines(varOf('canon_notes'));
      const canonRaw = varOf('canon_notes');

      const castHtml = sceneInfo.cast.length
        ? sceneInfo.cast.map((n) => {
          const dead = isDead(n);
          const inR = ROSTER_NAMES.has(n);
          return `<button class="dn-mini-btn" data-chip-open="${esc(n)}" style="margin:0 3px 3px 0;background:${dead ? '#ecd0d0' : '#e8dac0'};${dead ? 'text-decoration:line-through;color:#8c2a2a;' : ''}${inR ? '' : 'cursor:default;'}">${esc(n)}</button>`;
        }).join('')
        : '<span style="color:#7d6b57;">감지된 인물 없음</span>';

      book.innerHTML = `
        <div class="dn-page">
          <div class="dn-page-top"><span>CASE FILE · 현장 개요</span><span>${esc(sceneInfo.date || '—')}</span></div>
          <div class="dn-banner">
            ${assetImgHtml('bg_noir_city.1', '도시 전경', '')}
            <div class="dn-banner-cap">Dead or Alove : 지심수배 · 현장 브리핑</div>
          </div>
          <div class="dn-note">
            <div class="dn-note-title">현재 현장 상태</div>
            <div class="dn-kv-row"><b>위치</b><span>${esc(sceneInfo.location || '확인 전')}</span></div>
            <div class="dn-kv-row"><b>등장</b><div>${castHtml}</div></div>
            <div class="dn-kv-row" style="margin-bottom:0;"><b>현황</b><span>등록 수배자 ${ROSTER.length}명 · 사망 확인 <b>${deadCount}명</b></span></div>
          </div>
          <div class="dn-note" style="flex:1;overflow-y:auto;">
            <div class="dn-note-title">
              <span>세계관 현장 브리핑</span>
              <button class="dn-mini-btn" id="dn-edit-global">${editingGlobal ? '닫기' : '편집'}</button>
            </div>
            ${editingGlobal ? `
              <div style="font-size:10px;color:#6c4327;font-weight:700;">세계관 현장 메모 (world_memo)</div>
              <textarea class="dn-edit-area" id="dn-ed-world" placeholder="세계관 현장 메모">${esc(worldMemo)}</textarea>
              <div style="font-size:10px;color:#6c4327;font-weight:700;margin-top:6px;">확정 추가 설정 (canon_notes)</div>
              <textarea class="dn-edit-area" id="dn-ed-canon" placeholder="최우선 준수 설정">${esc(canonRaw)}</textarea>
              <button class="dn-mini-btn" id="dn-save-global" style="margin-top:5px;">모두 저장</button>
            ` : `
              <div style="font-size:11px;line-height:1.5;color:#3d2f23;margin-bottom:6px;">${esc(OVERVIEW_BRIEF)}</div>
              ${worldLines.length
                ? `<div class="dn-timeline">${worldLines.map(formatNoteLineHtml).join('')}</div>`
                : (archiveWorldLatest
                  ? `<div style="margin-top:4px;">${formatNoteLineHtml(archiveWorldLatest)}</div>`
                  : '')}
            `}
          </div>
        </div>
        ${ringsHtml()}
        <div class="dn-page">
          <div class="dn-page-top"><span>DOSSIER INDEX</span><span>확정 설정 ${canonLines.length}줄</span></div>
          <div class="dn-banner">
            <img data-asset="bg_wanted_lobby.1" alt="수배 로비" style="display:none;" />
            <div class="dn-banner-cap">수배자 명단 바로가기 & 확정 추가 설정</div>
          </div>
          <div class="dn-jump-grid">
            ${SECTION_SPREADS.filter((s) => Array.isArray(s.indices)).map((s) =>
              `<button class="dn-jump" data-jump="${s.key}">${esc(s.label)} (${s.indices.length}명)</button>`
            ).join('')}
          </div>
          <div class="dn-note" style="flex:1;overflow-y:auto;">
            <div class="dn-note-title">확정 추가 설정 (canon_notes)</div>
            ${canonLines.length
              ? `<div class="dn-timeline">${canonLines.map(formatNoteLineHtml).join('')}</div>`
              : '<div style="color:#7d6b57;">기록된 확정 설정이 없습니다.</div>'}
          </div>
        </div>
      `;

      book.querySelectorAll('[data-jump]').forEach((b) => {
        b.addEventListener('click', () => { activeSpread = b.getAttribute('data-jump'); renderModalContent(); });
      });
      book.querySelectorAll('[data-chip-open]').forEach((b) => {
        const nm = b.getAttribute('data-chip-open');
        if (ROSTER_NAMES.has(nm)) {
          b.addEventListener('click', () => { detailCharName = nm; renderModalContent(); });
        }
      });
      const eg = document.getElementById('dn-edit-global');
      if (eg) eg.addEventListener('click', () => { editingGlobal = !editingGlobal; renderModalContent(); });
      const sg = document.getElementById('dn-save-global');
      if (sg) sg.addEventListener('click', async () => {
        const w = document.getElementById('dn-ed-world').value;
        const c = document.getElementById('dn-ed-canon').value;
        editingGlobal = false;
        await writeNotebookVars({ world_memo: w, canon_notes: c });
        toast('현장 메모 & 확정 설정 저장 완료!', 'ok');
      });
      setSpreadFooter();
      applyFlipAnim(book);
      await hydrateImages(book);
      return;
    }

    if (sp.kind === 'archive') {
      const worldLines = splitLines(varOf('archive_world'));
      const logLines = splitLines(varOf('archive_log'));
      book.innerHTML = `
        <div class="dn-page">
          <div class="dn-page-top"><span>이전 기록 · 세계관 아카이브</span><span>${worldLines.length}/30</span></div>
          <div class="dn-timeline" style="max-height:430px;">
            ${worldLines.length
              ? worldLines.map(formatNoteLineHtml).join('')
              : '<div class="dn-note">누적된 세계관 아카이브가 없습니다.</div>'}
          </div>
        </div>
        ${ringsHtml()}
        <div class="dn-page">
          <div class="dn-page-top"><span>이전 기록 · 사건 타임라인</span><span>${logLines.length}/40</span></div>
          <div class="dn-timeline" style="max-height:430px;">
            ${logLines.length
              ? logLines.map(formatNoteLineHtml).join('')
              : '<div class="dn-note">누적된 사건 타임라인이 없습니다.</div>'}
          </div>
        </div>
      `;
      setSpreadFooter();
      applyFlipAnim(book);
      return;
    }

    if (sp.kind === 'photos') {
      const perPage = Number(prefs.photosPerPage) === 12 ? 12 : 8;
      let filteredPhotos = photoFilterChar
        ? chatPhotos.filter((p) => pinnedPhotosOf(photoFilterChar).some((s) => s.key === p.key))
        : chatPhotos;
      if (prefs.hidePinnedPhotos && !photoFilterChar) {
        filteredPhotos = filteredPhotos.filter((p) => pinnedOwnersOf(p.key).length === 0);
      }
      const total = filteredPhotos.length;
      const totalPages = Math.max(1, Math.ceil(total / perPage));
      if (photoPage >= totalPages) photoPage = totalPages - 1;
      if (photoPage < 0) photoPage = 0;
      const slice = filteredPhotos.slice(photoPage * perPage, photoPage * perPage + perPage);
      const halfPh = perPage / 2;
      const leftPhotos = slice.slice(0, halfPh);
      const rightPhotos = slice.slice(halfPh, perPage);
      const optsHtml = ROSTER.map((r) => `<option value="${esc(r.name)}">${esc(r.num)} ${esc(r.name)}</option>`).join('');
      const badgesHtmlFor = (photoKey) => {
        const owners = pinnedOwnersOf(photoKey);
        return owners.map((ow) => `<span class="dn-pbadge">📌 ${esc(ow)}<button data-unpin-owner="${esc(ow)}" data-unpin-key="${esc(photoKey)}">✕</button></span>`).join('');
      };
      const cardHtml = (p, localIdx) => `
        <div class="dn-pcard" data-pcard-idx="${localIdx}">
          <div class="dn-pthumb" data-zoom="1">
            ${photoImgHtml(p.url || '', p.inlayId || '', '현장 사진', '사진 로딩…')}
          </div>
          <div class="dn-pmeta"><span>#${p.msgIdx}</span><span>${esc(p.date || '날짜 없음')}</span></div>
          <div class="dn-ppin-row">
            <select class="dn-pselect" id="dn-psel-${localIdx}">${optsHtml}</select>
            <button class="dn-mini-btn" data-pin-idx="${localIdx}">꽂기</button>
            <button class="dn-psug-plus" data-pop-idx="${localIdx}" title="이름/초성 검색으로 여러 명 꽂기">+</button>
          </div>
          <div class="dn-pbadges" data-pbadges-key="${esc(p.key)}">${badgesHtmlFor(p.key)}</div>
        </div>
      `;

      const renderPinPopover = () => {
        const old = document.getElementById('dn-pin-pop-bg');
        if (old) old.remove();
        if (!pinPopoverPhoto) return;
        const p = pinPopoverPhoto;
        const owners = pinnedOwnersOf(p.key);
        const matched = ROSTER.filter((r) => matchesCharQuery(r, pinPopoverQuery));
        const bg = document.createElement('div');
        bg.className = 'dn-pin-pop-bg';
        bg.id = 'dn-pin-pop-bg';
        bg.innerHTML = `
          <div class="dn-pin-pop">
            <div class="dn-pin-pop-hd">
              <span>인물 검색 · 다중 꽂기 (#${p.msgIdx})</span>
              <button class="dn-mini-btn" id="dn-pop-close" style="background:#5a3a2e;color:#fff;border-color:#946d58;">닫기 ✕</button>
            </div>
            <div class="dn-pin-pop-body">
              <input class="dn-pin-search" id="dn-pop-search" type="text" value="${esc(pinPopoverQuery)}" placeholder="이름, 초성(ㅅㅁ), 번호(01)로 빠르게 검색…" />
              ${recentPinned.length ? `
                <div>
                  <div class="dn-pin-sec-lbl">최근 꽂은 인물</div>
                  <div class="dn-pin-chip-grid">
                    ${recentPinned.map((nm) => {
                      const on = owners.includes(nm);
                      return `<button class="dn-pin-chip ${on ? 'on' : ''}" data-pop-toggle="${esc(nm)}">${on ? '✓ ' : '+ '}${esc(nm)}</button>`;
                    }).join('')}
                  </div>
                </div>
              ` : ''}
              <div>
                <div class="dn-pin-sec-lbl">전체 인물 (${matched.length}명)</div>
                <div class="dn-pin-chip-grid">
                  ${matched.length
                    ? matched.map((r) => {
                        const on = owners.includes(r.name);
                        return `<button class="dn-pin-chip ${on ? 'on' : ''}" data-pop-toggle="${esc(r.name)}">${on ? '✓ ' : ''}${esc(r.num)} ${esc(r.name)}</button>`;
                      }).join('')
                    : '<span style="font-size:11px;color:#7d6b57;">일치하는 인물이 없어요.</span>'}
                </div>
              </div>
            </div>
          </div>
        `;
        document.body.appendChild(bg);
        bg.addEventListener('click', (e) => { if (e.target === bg) { pinPopoverPhoto = null; renderPinPopover(); } });
        document.getElementById('dn-pop-close').addEventListener('click', () => { pinPopoverPhoto = null; renderPinPopover(); });
        const inp = document.getElementById('dn-pop-search');
        if (inp) {
          inp.focus();
          const len = inp.value.length;
          try { inp.setSelectionRange(len, len); } catch { /* ignore */ }
          inp.addEventListener('input', () => { pinPopoverQuery = inp.value; renderPinPopover(); });
        }
        bg.querySelectorAll('[data-pop-toggle]').forEach((cb) => {
          cb.addEventListener('click', async () => {
            const nm = cb.getAttribute('data-pop-toggle');
            const already = pinnedOwnersOf(p.key).includes(nm);
            const inPlace = !photoFilterChar;
            if (already) await unpinPhotoFromChar(nm, p.key, inPlace);
            else await pinPhotoToChar(nm, p, inPlace);
            if (inPlace) {
              const targetBadge = book.querySelector('.dn-pbadges[data-pbadges-key="' + CSS.escape(p.key) + '"]');
              if (targetBadge) {
                targetBadge.innerHTML = badgesHtmlFor(p.key);
                targetBadge.querySelectorAll('[data-unpin-owner]').forEach(bindUnpinBtn);
              }
            }
            renderPinPopover();
          });
        });
      };

      const filterBarHtml = photoFilterChar
        ? `<div class="dn-ph-filter-bar"><span>📌 ${esc(photoFilterChar)} 사진만 보기 (${total}장)</span><button class="dn-mini-btn" id="dn-ph-clear-filter">전체 보기</button></div>`
        : '';

      book.innerHTML = `
        <div class="dn-page">
          <div class="dn-page-top"><span>현장 사진 · 증거 앨범</span><span>총 ${total}장 (${photoPage + 1}/${totalPages})</span></div>
          ${filterBarHtml}
          ${leftPhotos.length
            ? `<div class="dn-pgrid">${leftPhotos.map((p, idx) => cardHtml(p, idx)).join('')}</div>`
            : (photoFilterChar
              ? `<div class="dn-note">${esc(photoFilterChar)}에 꽂힌 현장 사진이 아직 없어요. <b>전체 보기</b>에서 사진을 꽂아주세요!</div>`
              : '<div class="dn-note">채팅에 생성된 삽화가 아직 없어요. 삽화가 출력되면 자동으로 이곳에 모입니다!</div>')}
        </div>
        ${ringsHtml()}
        <div class="dn-page">
          <div class="dn-page-top">
            <span>인물에 꽂기 · 확대 보기</span>
            <span style="display:flex;gap:4px;">
              <button class="dn-mini-btn" id="dn-ph-prev" ${photoPage <= 0 ? 'disabled' : ''}>◀ 최신</button>
              <button class="dn-mini-btn" id="dn-ph-next" ${photoPage >= totalPages - 1 ? 'disabled' : ''}>이전 ▶</button>
            </span>
          </div>
          ${rightPhotos.length
            ? `<div class="dn-pgrid">${rightPhotos.map((p, idx) => cardHtml(p, idx + 4)).join('')}</div>`
            : '<div class="dn-note" style="color:#7d6b57;">이 페이지의 나머지 사진이 없습니다.</div>'}
        </div>
      `;

      const refreshPhotoBadges = (photoKey) => {
        book.querySelectorAll('.dn-pbadges').forEach((el) => {
          if (el.getAttribute('data-pbadges-key') !== photoKey) return;
          el.innerHTML = badgesHtmlFor(photoKey);
          el.querySelectorAll('[data-unpin-owner]').forEach(bindUnpinBtn);
        });
      };
      const bindUnpinBtn = (btn) => {
        btn.addEventListener('click', async () => {
          const ow = btn.getAttribute('data-unpin-owner');
          const pk = btn.getAttribute('data-unpin-key');
          await unpinPhotoFromChar(ow, pk, Boolean(!photoFilterChar));
          if (!photoFilterChar) refreshPhotoBadges(pk);
        });
      };

      const cf = document.getElementById('dn-ph-clear-filter');
      if (cf) cf.addEventListener('click', () => { photoFilterChar = null; photoPage = 0; renderModalContent(); });
      const pp = document.getElementById('dn-ph-prev');
      if (pp) pp.addEventListener('click', () => { if (photoPage > 0) { photoPage--; lastFlipDir = 'prev'; renderModalContent(); } });
      const pn = document.getElementById('dn-ph-next');
      if (pn) pn.addEventListener('click', () => { if (photoPage < totalPages - 1) { photoPage++; lastFlipDir = 'next'; renderModalContent(); } });
      book.querySelectorAll('[data-pop-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.getAttribute('data-pop-idx'));
          if (!slice[i]) return;
          pinPopoverPhoto = slice[i];
          pinPopoverQuery = '';
          renderPinPopover();
        });
      });
      book.querySelectorAll('[data-pin-idx]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const i = Number(btn.getAttribute('data-pin-idx'));
          const sel = document.getElementById('dn-psel-' + i);
          if (!sel || !slice[i]) return;
          await pinPhotoToChar(sel.value, slice[i], true);
          refreshPhotoBadges(slice[i].key);
        });
      });
      book.querySelectorAll('[data-unpin-owner]').forEach(bindUnpinBtn);

      setSpreadFooter();
      applyFlipAnim(book);
      renderPinPopover();
      await hydrateImages(book);
      return;
    }

    const filteredRoster = ROSTER.filter((r) =>
      rosterFilter === 'alive' ? !isDead(r.name)
        : rosterFilter === 'dead' ? isDead(r.name)
        : true
    );
    const isList = prefs.rosterView === 'list';
    const perPage = isList ? 16 : 4;
    const totalRosterPages = Math.max(1, Math.ceil(filteredRoster.length / perPage));
    rosterPage = clamp(rosterPage, 0, totalRosterPages - 1);
    const items = filteredRoster.slice(rosterPage * perPage, rosterPage * perPage + perPage);
    const half = isList ? 8 : 2;
    const leftItems = items.slice(0, half);
    const rightItems = items.slice(half, half * 2);
    const deadTotal = ROSTER.filter((r) => isDead(r.name)).length;
    const aliveTotal = ROSTER.length - deadTotal;

    const mkListRow = (r) => {
      const d = isDead(r.name);
      return `<div class="dn-rrow ${d ? 'dead' : ''}" data-open-dossier="${esc(r.name)}">
        <div class="dn-rrow-left">
          <span class="dn-rrow-num">${esc(r.num)}</span>
          <span class="dn-rrow-name">${esc(r.name)}</span>
          <span class="dn-rrow-role">${esc(varOf('ability_' + r.name) || r.ability || r.role || '')}</span>
        </div>
        <span class="dn-badge ${d ? 'dead' : 'live'}">${d ? '사망' : '추적'}</span>
      </div>`;
    };

    const pageOpts = Array.from({ length: totalRosterPages }, (_, pi) => {
      const a = String(pi * perPage + 1).padStart(2, '0');
      const b = String(Math.min(filteredRoster.length, (pi + 1) * perPage)).padStart(2, '0');
      return `<option value="${pi}" ${pi === rosterPage ? 'selected' : ''}>${pi + 1}/${totalRosterPages} (${a}~${b})</option>`;
    }).join('');

    const barHtml = `
      <div class="dn-roster-bar">
        <button class="dn-rf-chip ${rosterFilter === 'all' ? 'on' : ''}" data-rf="all">전체 ${ROSTER.length}</button>
        <button class="dn-rf-chip ${rosterFilter === 'alive' ? 'on' : ''}" data-rf="alive">생존 ${aliveTotal}</button>
        <button class="dn-rf-chip ${rosterFilter === 'dead' ? 'on' : ''}" data-rf="dead">사망 ${deadTotal}</button>
        <button class="dn-rf-chip" id="dn-rview-toggle" title="카드/목록 보기 전환">${isList ? '목록 ▾' : '카드 ▾'}</button>
        <select id="dn-rpage-sel" style="font-size:10px;padding:1px 4px;border-radius:4px;border:1px solid rgba(110,82,50,0.34);background:#fffdf7;color:#3a2515;">${pageOpts}</select>
      </div>
    `;

    book.innerHTML = `
      <div class="dn-page">
        <div class="dn-page-top"><span>인물 명부 · ${rosterPage + 1}/${totalRosterPages}</span>${barHtml}</div>
        ${isList
          ? `<div class="dn-rlist">${leftItems.map(mkListRow).join('') || '<div style="opacity:0.6;padding:12px;">해당 인물이 없습니다.</div>'}</div>`
          : `<div class="dn-polaroid-grid">${leftItems.map(polaroidCardHtml).join('') || '<div style="opacity:0.6;padding:12px;">해당 인물이 없습니다.</div>'}</div>`}
      </div>
      ${ringsHtml()}
      <div class="dn-page">
        <div class="dn-page-top"><span>CASE NO. ${String(rosterPage * perPage + 1).padStart(2, '0')} ~ ${String(Math.min(filteredRoster.length, (rosterPage + 1) * perPage)).padStart(2, '0')}</span><span>${isList ? '대형 목록' : 'PAGE R'}</span></div>
        ${isList
          ? `<div class="dn-rlist">${rightItems.map(mkListRow).join('')}</div>`
          : `<div class="dn-polaroid-grid">${rightItems.map(polaroidCardHtml).join('')}</div>`}
      </div>
    `;

    book.querySelectorAll('[data-rf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rosterFilter = btn.getAttribute('data-rf') || 'all';
        rosterPage = 0;
        renderModalContent();
      });
    });
    document.getElementById('dn-rview-toggle').addEventListener('click', async () => {
      prefs.rosterView = isList ? 'card' : 'list';
      rosterPage = 0;
      await savePrefs();
      renderModalContent();
    });
    document.getElementById('dn-rpage-sel').addEventListener('change', (e) => {
      rosterPage = Number(e.target.value) || 0;
      renderModalContent();
    });
    book.querySelectorAll('[data-open-dossier]').forEach((card) => {
      card.addEventListener('click', () => {
        lastFlipDir = 'open';
        detailCharName = card.getAttribute('data-open-dossier');
        editingChar = null;
        renderModalContent();
      });
    });

    renderFooterNav(
      rosterPage > 0 ? ('이전 ' + rosterPage + '/' + totalRosterPages) : '개요',
      rosterPage < totalRosterPages - 1 ? ('다음 ' + (rosterPage + 2) + '/' + totalRosterPages) : '이전 기록',
      '인물 ' + (rosterPage + 1) + ' / ' + totalRosterPages + '  ·  ' + (isList ? '목록' : '카드'),
      () => {
        if (rosterPage > 0) { rosterPage -= 1; lastFlipDir = 'prev'; renderModalContent(); }
        else { activeSpread = 'overview'; lastFlipDir = 'prev'; renderModalContent(); }
      },
      () => {
        if (rosterPage < totalRosterPages - 1) { rosterPage += 1; lastFlipDir = 'next'; renderModalContent(); }
        else { activeSpread = 'archive'; lastFlipDir = 'next'; renderModalContent(); }
      }
    );
    applyFlipAnim(book);
    await hydrateImages(book);
  }

  async function openCharDossier(name) {
    detailCharName = name;
    hasMinimizedState = false;
    isEdgeMinimized = false;
    editingChar = null;
    editingGlobal = false;
    activeSpread = findSpreadForChar(name);
    await openNotebook(activeSpread, true, false);
  }

  async function openNotebook(spread = null, keepDetail = false, _forceCover = null) {
    isEdgeMinimized = false;
    if (hasMinimizedState && !spread && !keepDetail) {
      hasMinimizedState = false;
    } else {
      hasMinimizedState = false;
      if (!keepDetail) detailCharName = null;
      if (spread) activeSpread = spread;
    }
    lastFlipDir = 'open';
    const prevHash = lastMsgHash;
    // syncData가 renderModalContent()를 중복 호출하지 않도록 visible을 나중에 켬
    visible = false;
    hudBodySig = '';
    await syncData(true);
    visible = true;
    await renderModalContent();
    try { await Risuai.showContainer('fullscreen'); } catch (e) { console.warn('[JishimHUD] showContainer', e); }
    if (!lastMsgHash) lastMsgHash = prevHash;
  }

  async function minimizeNotebook() {
    hasMinimizedState = true;
    isEdgeMinimized = true;
    visible = false;
    editingChar = null;
    editingGlobal = false;
    pinPopoverPhoto = null;
    const oldPop = document.getElementById('dn-pin-pop-bg');
    if (oldPop) oldPop.remove();
    const syncBrandTitle = () => {
      const el = document.getElementById('dn-brand-title');
      if (el) el.textContent = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
    };
    syncBrandTitle();
    document.getElementById('dn-brand-dot').addEventListener('click', async () => {
      const cur = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
      const next = prompt('새 수첩 제목을 입력하세요 (비우면 기본값으로 복귀):', cur);
      if (next === null) return;
      prefs.customTitle = next.trim();
      await savePrefs();
      syncBrandTitle();
      hudBodySig = '';
      await renderHud();
      toast('수첩 제목을 변경했어요.', 'ok');
    });
    const setBg = document.getElementById('dn-settings-bg');
    if (setBg) setBg.classList.remove('show');
    try { await Risuai.hideContainer(); } catch (e) { console.warn('[JishimHUD] hideContainer', e); }
    hudBodySig = '';
    await renderHud();
  }

  async function closeNotebook() {
    visible = false;
    hasMinimizedState = false;
    isEdgeMinimized = false;
    activeSpread = 'overview';
    detailCharName = null;
    editingChar = null;
    editingGlobal = false;
    pinPopoverPhoto = null;
    const oldPop = document.getElementById('dn-pin-pop-bg');
    if (oldPop) oldPop.remove();
    const syncBrandTitle = () => {
      const el = document.getElementById('dn-brand-title');
      if (el) el.textContent = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
    };
    syncBrandTitle();
    document.getElementById('dn-brand-dot').addEventListener('click', async () => {
      const cur = (prefs.customTitle && prefs.customTitle.trim()) || '신도연의 수사 수첩';
      const next = prompt('새 수첩 제목을 입력하세요 (비우면 기본값으로 복귀):', cur);
      if (next === null) return;
      prefs.customTitle = next.trim();
      await savePrefs();
      syncBrandTitle();
      hudBodySig = '';
      await renderHud();
      toast('수첩 제목을 변경했어요.', 'ok');
    });
    const setBg = document.getElementById('dn-settings-bg');
    if (setBg) setBg.classList.remove('show');
    try { await Risuai.hideContainer(); } catch (e) { console.warn('[JishimHUD] hideContainer', e); }
    hudBodySig = '';
    await renderHud();
  }

  window.addEventListener('keydown', (e) => {
    if (!visible) return;
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    const typing = tag === 'textarea' || tag === 'input';
    if (e.key === 'Escape') {
      const pop = document.getElementById('dn-pin-pop-bg');
      if (pop) { pinPopoverPhoto = null; pop.remove(); return; }
      const lb = document.getElementById('dn-lightbox');
      if (lb && lb.classList.contains('show')) { lightboxUrl = ''; lb.classList.remove('show'); return; }
      if (detailCharName) { lastFlipDir = 'prev'; detailCharName = null; editingChar = null; renderModalContent(); }
      else closeNotebook();
    } else if (!typing && e.key === 'ArrowRight') {
      stepSpread(1);
    } else if (!typing && e.key === 'ArrowLeft') {
      stepSpread(-1);
    }
  });

  async function toggleHudHidden() {
    prefs.hidden = !prefs.hidden;
    await savePrefs();
    hudBodySig = '';
    await updateHudVisibility();
    if (!prefs.hidden) await syncData(true);
  }

  async function cleanup() {
    unloaded = true;
    if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    await removeHud();
    for (const u of createdBlobUrls) {
      try { URL.revokeObjectURL(u); } catch { /* ignore */ }
    }
    createdBlobUrls.length = 0;
    try {
      if (btnHamburgerId && typeof Risuai.unregisterUIPart === 'function') await Risuai.unregisterUIPart(btnHamburgerId);
      if (btnChatId && typeof Risuai.unregisterUIPart === 'function') await Risuai.unregisterUIPart(btnChatId);
      if (btnSettingId && typeof Risuai.unregisterUIPart === 'function') await Risuai.unregisterUIPart(btnSettingId);
    } catch { /* ignore */ }
  }

  await loadPrefs();
  try { await Risuai.onUnload(cleanup); } catch { /* ignore */ }

  try { btnSettingId = await Risuai.registerSetting('수사 수첩 HUD', () => openNotebook('overview'), '🗂️', 'html'); } catch { /* ignore */ }
  try { btnHamburgerId = await Risuai.registerButton({ name: '수사 수첩', icon: '🗂️', iconType: 'html', location: 'hamburger' }, () => openNotebook('overview')); } catch { /* ignore */ }
  try { btnChatId = await Risuai.registerButton({ name: '수첩 HUD', icon: '🗂️', iconType: 'html', location: 'chat' }, toggleHudHidden); } catch { /* ignore */ }

  await syncData(true);
  pollTimer = setInterval(() => { syncData(false); }, POLL_MS);
})();
