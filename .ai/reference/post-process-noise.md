# Post-process: `unify-noise-filter`

适用于 Business 图标(品牌渐变 + 噪点),把每个 SVG 里的噪点滤镜参数统一成标准值。

## 为什么要统一

Figma 里设计师调噪点时,`baseFrequency` 和 `flood-color` 容易飘 —— 有的图标噪点过粗,有的过细;有的颜色透明度高,有的低。整套图标摆在一起就会"质感不一致"。

我们的标准值(由设计师确认):

| 参数 | 标准值 | 含义 |
|------|--------|------|
| `feTurbulence` 的 `baseFrequency` | `"4 4"` | 噪点频率,数值越大噪点越细 |
| `feFlood` 的 `flood-color` | `"rgba(0,0,0,0.10)"` | 噪点叠加色,10% 透明度黑色 |

## 实现:`sed` 脚本片段

Skill 在 Step 5(post-process)对每个 business SVG 跑下面这段。`{file}` 是当前处理的 SVG 文件路径。

```bash
# macOS / BSD sed
sed -i '' -E \
  -e 's/(<feTurbulence[^>]*baseFrequency=)"[^"]*"/\1"4 4"/g' \
  -e 's/(<feFlood[^>]*flood-color=)"[^"]*"/\1"rgba(0,0,0,0.10)"/g' \
  "{file}"

# GNU sed(Linux / CI)
sed -i -E \
  -e 's/(<feTurbulence[^>]*baseFrequency=)"[^"]*"/\1"4 4"/g' \
  -e 's/(<feFlood[^>]*flood-color=)"[^"]*"/\1"rgba(0,0,0,0.10)"/g' \
  "{file}"
```

注意 macOS 的 `sed -i ''`(空字符串 backup 后缀)和 Linux 的 `sed -i` 不同 —— Skill 要根据平台分支。或者直接用 Python 字符串替换,避免平台问题:

```python
import re, pathlib
content = pathlib.Path(file).read_text()
content = re.sub(r'(<feTurbulence[^>]*baseFrequency=)"[^"]*"', r'\1"4 4"', content)
content = re.sub(r'(<feFlood[^>]*flood-color=)"[^"]*"', r'\1"rgba(0,0,0,0.10)"', content)
pathlib.Path(file).write_text(content)
```

## 验证

跑完后用这个命令核对(`<out>` 替换成 business 类的 `out` 路径):

```bash
# 应该是 business 类的图标总数
grep -l 'baseFrequency="4 4"' <out>/*.svg | wc -l
grep -l 'flood-color="rgba(0,0,0,0.10)"' <out>/*.svg | wc -l
```

两个数字相等且等于 business 图标数 → 通过。
任何一个数字偏小 → 有 SVG 缺噪点定义,需要手工查。

## 边界情况

- **SVG 里没有 `feTurbulence` / `feFlood`** —— 跳过,不报错(可能是 logo 类放错位置了,或某个 business 图标设计上就没噪点;Skill 不强加)
- **同一个 SVG 里有多个 `feTurbulence`** —— 全部替换为 `"4 4"`,这是预期行为
- **参数已经是标准值** —— sed 仍会执行,但内容不变,无副作用

## 这套参数怎么定下来的

参数值不是拍脑袋来的:之前在 pa-omni-ui 项目对 50 个 business 图标人工调试时,发现 `baseFrequency="4 4"` + `flood-color="rgba(0,0,0,0.10)"` 是噪点最不抢戏、又能保持质感识别度的组合。如果将来设计标准更新,改这两个值即可,Skill 自动跟上。
