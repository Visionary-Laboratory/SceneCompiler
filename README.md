<div align="center">

# SceneCompiler

**Build Less, See Better for Token-Efficient Spatial Reasoning over Videos**

<a href="https://arxiv.org/abs/2612.26210"><img src="https://img.shields.io/badge/arXiv-2612.26210-b31b1b.svg" alt="arXiv"></a>
<a href="https://visionary-laboratory.github.io/SceneCompiler/"><img src="https://img.shields.io/badge/Website-Project-blue" alt="Website"></a>

</div>

[![Frames from different moments in a video are brought into a shared 3D view to answer a direction question.](https://visionary-laboratory.github.io/SceneCompiler/assets/relative-direction.webp)](https://visionary-laboratory.github.io/SceneCompiler/#geometry)

SceneCompiler selects video frames relevant to a spatial question, builds a compact 3D scene and renders the views that help answer it. The approach requires no additional training.

## Long-video results

On 197 MMSI-Video-Bench questions about videos longer than two minutes, Gemini 3.8 Flash (medium) achieved **4.57 percentage points higher accuracy at 23% of the weighted token cost**. [Table 2](https://arxiv.org/html/2612.26210v1)

| Method | QA accuracy | Weighted token cost |
| --- | ---: | ---: |
| Direct video at 2 FPS | 61.42% | 433.57k |
| SceneCompiler | **65.99%** | **97.85k** |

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
