<div align="center">

# SceneCompiler

**Build Less, See Better for Token-Efficient Spatial Reasoning over Videos**

<a href="https://arxiv.org/abs/2612.26210"><img src="https://img.shields.io/badge/arXiv-2612.26210-b31b1b.svg" alt="arXiv"></a>
<a href="https://visionary-laboratory.github.io/SceneCompiler/"><img src="https://img.shields.io/badge/Website-Project-blue" alt="Website"></a>

</div>

[![Frames from different moments in a video are brought into a shared 3D view to answer a direction question.](https://visionary-laboratory.github.io/SceneCompiler/assets/relative-direction.webp)](https://visionary-laboratory.github.io/SceneCompiler/#geometry)

SceneCompiler selects video frames relevant to a spatial question, builds a compact 3D scene and renders the views that help answer it. The approach requires no additional training.

## Long-video results

With **GPT-6 Astra (high)**, SceneCompiler improved spatial QA on both long-video benchmarks at **about 1/6 of the weighted token cost** of direct video QA at 2 FPS. [Tables 1 and 2](https://arxiv.org/pdf/2612.26210#page=6)

| Benchmark | Direct video (2 FPS) | SceneCompiler | Gain | Weighted token cost per question (direct → ours) |
| --- | ---: | ---: | ---: | ---: |
| ReVSI (>3 min) | 83.59 | **87.66** | +4.07 points | 232.51k → **35.70k (15%)** |
| MMSI-Video-Bench (>2 min) | 76.14% | **81.73%** | +5.59 pp | 124.11k → **21.24k (17%)** |

ReVSI reports a composite score out of 100. MMSI-Video-Bench reports accuracy over 197 questions. Weighted token cost counts input tokens plus five times output tokens across all VLM calls.

## Method

![Frame selection, question-conditioned 3D reconstruction and viewpoint selection](https://visionary-laboratory.github.io/SceneCompiler/assets/method.webp)

Explore [four interactive scenes](https://visionary-laboratory.github.io/SceneCompiler/#geometry) and [eleven QA examples](https://visionary-laboratory.github.io/SceneCompiler/#examples). The [site branch](https://github.com/Visionary-Laboratory/SceneCompiler/tree/site) contains the project website. The research implementation has not been released.

## Citation

```bibtex
@misc{zhang2026scenecompiler,
  title = {{SceneCompiler}: Build Less, See Better for Token-Efficient Spatial Reasoning over Videos},
  author = {Zhang, Yiming and Hu, Yixiang and Dong, Peijun and Zhang, Shaofeng and
            Liu, Yuan and Zhang, Hongjie and Yang, Xue and Zhong, Zhihang},
  year = {2026},
  eprint = {2612.26210},
  archivePrefix = {arXiv},
  primaryClass = {cs.CV},
  url = {https://arxiv.org/abs/2612.26210}
}
```
