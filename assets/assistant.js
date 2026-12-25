(()=>{
"use strict";
const cards=[{"id": "intro", "title": "关于陈桐", "section": "认识陈桐", "tags": "关于陈桐 陈桐是谁？", "questions": ["陈桐是谁？"], "answer": "陈桐（Walle）是机器人工程师，专注履带车定位导航、机械臂视觉抓取与人形机器人运动控制。代表工作包括白桶寻物停车、SR5 抓杯和 G1 动作联调。", "url": "about.html#intro"}, {"id": "education", "title": "教育经历", "section": "认识陈桐", "tags": "教育经历 陈桐的学历和专业是什么？", "questions": ["陈桐的学历和专业是什么？"], "answer": "陈桐已取得菲律宾基督教大学信息技术应用博士学位。本科就读于法国克莱蒙商学院，专业为工商管理。", "url": "about.html#education"}, {"id": "tour", "title": "项目总览", "section": "认识陈桐", "tags": "项目总览 陈桐有多少个项目？", "questions": ["陈桐有多少个项目？"], "answer": "作品集展示五个工程专题和一个学术笔记入口。另有四篇技术手记和十个协作案例，内容有交叉，不能相加计算独立项目总数。", "url": "projects.html#tour"}, {"id": "strengths", "title": "技术特长", "section": "认识陈桐", "tags": "技术特长 陈桐最擅长什么技术？", "questions": ["陈桐最擅长什么技术？"], "answer": "陈桐的工作集中在感知和运动控制的衔接。履带车要把“找到白桶”变成合适的停车位置，机械臂要把“认出杯子”变成可以下抓的判断。另一个方向是把人体动作重定向到人形机器人，再做策略跟踪与现场联调。", "url": "about.html#strengths"}, {"id": "realWork", "title": "真机与离线边界", "section": "认识陈桐", "tags": "真机与离线边界 陈桐有哪些真实机器人项目？", "questions": ["陈桐有哪些真实机器人项目？"], "answer": "有现场依据的包括 580 履带车定位导航联调与寻物验收、珞石 SR5 视觉抓杯、宇树 G1 动作部署和乐队联调。无人机定位、补拍、部分抓取策略和多机器人调度另有离线数据或仿真，不能合并称为真机验收。", "url": "about.html#realWork"}, {"id": "teamWork", "title": "个人、同事与 AI 分工", "section": "认识陈桐", "tags": "个人、同事与 AI 分工 这些项目是陈桐独立开发的吗？", "questions": ["这些项目是陈桐独立开发的吗？"], "answer": "陈桐参与了机器人现场搭建、联调、偏差判断和验收。SR5 的 ROS 2 运动与夹爪服务由同事提供。Claude Code 和 Codex 协助过编程与调试，Codex 还协助实验复现、分析和网页制作。开源算法与底模保留上游归属。", "url": "about.html#teamWork"}, {"id": "role", "title": "项目分工", "section": "岗位与技术", "tags": "项目分工 陈桐亲手做了哪些事？", "questions": ["陈桐亲手做了哪些事？"], "answer": "两个能对照现场记录的例子是，陈桐排查了 580 换开发板后收不到点云的问题，也参与了 SR5 抓杯的标定排查和复测。无人机航线与多机协同则有单独标注的仿真或演示。", "url": "about.html#role"}, {"id": "techStack", "title": "工程技术栈", "section": "岗位与技术", "tags": "工程技术栈 陈桐的技术栈是什么？", "questions": ["陈桐的技术栈是什么？"], "answer": "机器人开发主要用 Python、ROS 2 和 DDS。训练与视觉处理涉及 PyTorch、CUDA、OpenCV 和 YOLO，仿真涉及 MuJoCo、Isaac Gym、Isaac Lab、Isaac Sim、Genesis 与 CARLA。工程环境包括 Linux、Git、Docker 和 Jetson。", "url": "about.html#techStack"}, {"id": "pcGpu", "title": "训练显卡", "section": "岗位与技术", "tags": "训练显卡 主要用的是什么显卡？", "questions": ["主要用的是什么显卡？"], "answer": "陈桐的工作站使用 NVIDIA GeForce RTX 5070 Ti，配有 16 GB 显存，用于本机训练与推理实验。访问这里的作品集不需要这张显卡。", "url": "about.html#pcGpu"}, {"id": "selfModel", "title": "小桐的问答方式", "section": "岗位与技术", "tags": "小桐的问答方式 小桐是怎么回答问题的？", "questions": ["小桐是怎么回答问题的？"], "answer": "公网版在浏览器里检索精选资料，直接显示核对过的文字和出处。陈桐另有本机 Qwen3-VL-2B 和两套 LoRA 的选段与生成实验。网页不会把问题发往个人电脑。", "url": "about.html#selfModel"}, {"id": "stack", "title": "软硬件", "section": "导航与移动操作", "tags": "软硬件 导航用了哪些技术？", "questions": ["导航用了哪些技术？"], "answer": "580 是差速履带底盘。AIRY96 提供激光点云和惯性数据，FAST-LIO 估计运动，ICP 帮助与已有地图对齐。固定站点可用 Dijkstra，自由目标可用 A* 规划路径。", "url": "concepts/navigation.html#stack"}, {"id": "vln", "title": "室外验收", "section": "导航与移动操作", "tags": "室外验收 找到白桶后，机器人怎么停车？", "questions": ["找到白桶后，机器人怎么停车？"], "answer": "实车沿既定路线寻找限定词表里的目标。识别到白桶后，系统用车体中心到桶表面的 1.10 米，减去约 0.50 米的车身半径，估算出 0.60 米净距。这个数表示停车间距，不能代表定位精度。", "url": "concepts/navigation.html#vln"}, {"id": "port", "title": "开发板迁移", "section": "导航与移动操作", "tags": "开发板迁移 Orin NX 换成 BM1688 遇到什么问题？", "questions": ["Orin NX 换成 BM1688 遇到什么问题？"], "answer": "两端沿用同一台 580 和同一颗雷达。迁到 BM1688 时，要重编 ARM64 后端、核对动态库，再逐项对齐雷达与 IMU 外参、YAML 和 URDF。两次路线不同，不能按点数给精度排高低。", "url": "concepts/navigation.html#port"}, {"id": "navMap", "title": "在线和离线建图", "section": "导航与移动操作", "tags": "在线和离线建图 在线建图与离线建图如何比较？", "questions": ["在线建图与离线建图如何比较？"], "answer": "在线建图要跟上实时传感器输入，离线建图可以固定录制数据、回放顺序和参数，便于复现差异。对比两块开发板时应先对齐雷达与 IMU 外参、时间和路线。现场两次路线不同，仅凭点数不能判断谁更准。", "url": "concepts/navigation.html#navMap"}, {"id": "drive", "title": "速度规划", "section": "导航与移动操作", "tags": "速度规划 为什么要在弯前减速？", "questions": ["为什么要在弯前减速？"], "answer": "演示先生成 28 条五次多项式候选路径，用车身包络筛掉净空不足的路线，再权衡长度、曲率和距离。弯前按横向加速度约束降速，接近目标时还要给机械臂留出可达的停靠位置。", "url": "concepts/navigation.html#drive"}, {"id": "navStop", "title": "停车与抓取的衔接", "section": "导航与移动操作", "tags": "停车与抓取的衔接 底盘停在哪里才能让机械臂抓到？", "questions": ["底盘停在哪里才能让机械臂抓到？"], "answer": "先给底盘留出安全净空，再看目标是否还在相机视野内、落在机械臂可达范围内，以及伸臂路径是否会碰到车体。实车白桶案例记录的是停车净距估计，后续抓取交接可以看移动操作示意。", "url": "concepts/navigation.html#navStop"}, {"id": "navLimits", "title": "实车寻物的边界", "section": "导航与移动操作", "tags": "实车寻物的边界 实车 VLN 能理解任意指令吗？", "questions": ["实车 VLN 能理解任意指令吗？"], "answer": "巡检车沿既定路线寻找限定词表里的目标，室外验收中识别白桶并停车。0.60 米是车身到桶面的估计净距。把一句话拆成多步的展示属于仿真实验，不能据此宣称开放词汇和多任务都通过了实车验收。", "url": "concepts/navigation.html#navLimits"}, {"id": "uav", "title": "无人机", "section": "导航与移动操作", "tags": "无人机 无人机 SLAM 怎么做的？", "questions": ["无人机 SLAM 怎么做的？"], "answer": "无人机部分分两条线，用 EuRoC 公开数据做离线定位分析，用航线仿真检查测绘覆盖。它们是独立实验，页面没有把它们作为陈桐亲自飞行的记录。", "url": "concepts/navigation.html#uav"}, {"id": "mobile", "title": "移动操作", "section": "导航与移动操作", "tags": "移动操作 VLN 怎么接上 VLA？", "questions": ["VLN 怎么接上 VLA？"], "answer": "先用视觉语言导航定位目标、完成停靠，再由视觉语言动作策略结合图像和指令选择操作动作。交接时还要检查视野、机械臂的可达范围和碰撞条件。这里展示的是设计思路。", "url": "concepts/dual.html#mobile"}, {"id": "arm", "title": "纸杯抓取", "section": "机械臂与视觉抓取", "tags": "纸杯抓取 认出了纸杯，为什么没下抓？", "questions": ["认出了纸杯，为什么没下抓？"], "answer": "连续三帧都认出了纸杯，但左前点预计修正 46.9 毫米，超过 40 毫米限额，所以暂停下抓。团队调整原点后，在中心附近 9 个位置各复测 3 次，均成功。结论限于这片区域。", "url": "notes/arm.html#arm"}, {"id": "srHardware", "title": "SR5 抓杯系统", "section": "机械臂与视觉抓取", "tags": "SR5 抓杯系统 奶茶机器人用的是什么硬件？", "questions": ["奶茶机器人用的是什么硬件？"], "answer": "抓杯工位由珞石 SR5 六轴机械臂、Intel D435i、Orin Nano 和乐白夹爪组成。相机装在腕部，随末端移动。系统先识别目标并估计偏差，再做视觉修正、复核和抓取。", "url": "notes/arm.html#srHardware"}, {"id": "srRole", "title": "抓取项目分工", "section": "机械臂与视觉抓取", "tags": "抓取项目分工 你在 SR5 项目里负责什么？", "questions": ["你在 SR5 项目里负责什么？"], "answer": "陈桐负责工位搭建、观察偏差和逐点验收。比如左前点识别成功却没下抓，他从中心重新量取位置，参与判断原点和修正范围。底层 ROS 2 运动与夹爪服务由同事提供，Claude Code 和 Codex 协助编程调试。", "url": "notes/arm.html#srRole"}, {"id": "srProof", "title": "九点抓取验收", "section": "机械臂与视觉抓取", "tags": "九点抓取验收 SR5 抓取成功率是多少？", "questions": ["SR5 抓取成功率是多少？"], "answer": "指定杯型与冻结参数下，中心附近九点网格每点 3 次，共 27 次，现场确认 27 次均自主夹起并举升。这个结果只覆盖该区域和工况，不能外推到所有杯型或整个工作区。", "url": "notes/arm.html#srProof"}, {"id": "srServo", "title": "三层视觉伺服", "section": "机械臂与视觉抓取", "tags": "三层视觉伺服 SR5 怎么把图像偏差变成机械臂修正？", "questions": ["SR5 怎么把图像偏差变成机械臂修正？"], "answer": "腕部相机观察杯心相对目标位置的像素误差。系统通过局部像素与末端位移的映射逐层修正，检查连续帧一致性、修正限额和累计残差。最后重新复核深度与可达性，超限时停止下抓。", "url": "notes/arm.html#srServo"}, {"id": "srDepth", "title": "深度噪声的处理", "section": "机械臂与视觉抓取", "tags": "深度噪声的处理 为什么不用最后一帧深度算抓取位置？", "questions": ["为什么不用最后一帧深度算抓取位置？"], "answer": "复盘发现杯心像素较稳定，但杯边深度有噪声。用最后一帧反投影覆盖已收敛的水平坐标会把误差带回来。调整后，水平位置沿用标称中心加累计视觉修正，深度主要用于距离、高度和可达性复核。", "url": "notes/arm.html#srDepth"}, {"id": "srVision", "title": "检测与举升的区别", "section": "机械臂与视觉抓取", "tags": "检测与举升的区别 杯体识别的 96.5% 是什么意思？", "questions": ["杯体识别的 96.5% 是什么意思？"], "answer": "抓杯检测模型的内部版本号是 v5，底层采用 YOLOv8m，指定验证集的 mAP50 为 96.5%。这衡量的是杯体检测，抓取还要经过视觉修正、夹持和举升验收。", "url": "notes/arm.html#srVision"}, {"id": "srGrip", "title": "夹爪假成功", "section": "机械臂与视觉抓取", "tags": "夹爪假成功 怎样识别夹爪假成功？", "questions": ["怎样识别夹爪假成功？"], "answer": "早期拿各个阶段的最大开口判断成功，会把初始开口误当成杯子阻挡。后来只比较当前阶段的目标值和反馈值。对软纸杯，阻挡信息用于限制继续挤压，抓取结果还要看是否真正夹起、举升。", "url": "notes/arm.html#srGrip"}, {"id": "handSwap", "title": "夹爪换灵巧手", "section": "机械臂与视觉抓取", "tags": "夹爪换灵巧手 珞石 SR5 能直接换灵巧手吗？", "questions": ["珞石 SR5 能直接换灵巧手吗？"], "answer": "可以作为末端改造方案评估。要核对机械接口、负载与重心、通信、电源、手腕空间和抓取策略。原来的 SR5 抓杯结果来自乐白夹爪，现有资料没有证明这台机械臂已完成灵巧手改装验收。", "url": "concepts/band.html#handSwap"}, {"id": "force", "title": "力反馈", "section": "机械臂与视觉抓取", "tags": "力反馈 送达数相同，受力差多少？", "questions": ["送达数相同，受力差多少？"], "answer": "在 MuJoCo 实验中，测力反馈延迟从 10 毫秒增至 30 毫秒，两组都送达 308 次。延迟较大的那组有 22 次超过 3 N，只看送达次数会漏掉这个差别。", "url": "notes/force.html#force"}, {"id": "band", "title": "演奏联调", "section": "人形机器人与灵巧手", "tags": "演奏联调 机器人乐队里陈桐负责什么？", "questions": ["机器人乐队里陈桐负责什么？"], "answer": "陈桐负责 G1 上肢和灵巧手的动作设计与联调。先把演奏动作映射到关节，单独校准手腕与手指，核对钢琴键位、吉他扫弦方向，再接上整支乐队的时间轴。", "url": "concepts/band.html#band"}, {"id": "glove", "title": "动捕手套", "section": "人形机器人与灵巧手", "tags": "动捕手套 动捕手套怎么控制灵巧手？", "questions": ["动捕手套怎么控制灵巧手？"], "answer": "手套先用传感器记录手指的弯曲，例如用磁编码测量转角。戴上后要校准个人手型，再把人的关节活动范围映射到机器人能执行的范围。", "url": "concepts/band.html#glove"}, {"id": "dex", "title": "手指模仿", "section": "人形机器人与灵巧手", "tags": "手指模仿 如何从人手示范学动作？", "questions": ["如何从人手示范学动作？"], "answer": "陈桐用 DexCap 的擦盘示范做了 64 帧离线分析。先把右手 21 个关键点换到掌心坐标系，再用五个指尖的位置反求机器人关节动作。", "url": "concepts/band.html#dex"}, {"id": "touch", "title": "触觉", "section": "人形机器人与灵巧手", "tags": "触觉 灵巧手怎么知道该用多大力？", "questions": ["灵巧手怎么知道该用多大力？"], "answer": "先判断是否接触，再结合形变和指力调整后续动作。演奏时要分别看指尖是否到达键位、是否压下、何时松开。控制方法还需要用具体传感器和任务验证。", "url": "concepts/band.html#touch"}, {"id": "football", "title": "运动跟踪", "section": "人形机器人与灵巧手", "tags": "运动跟踪 如何分析人形机器人踢球？", "questions": ["如何分析人形机器人踢球？"], "answer": "从支撑脚着地、摆动腿经过球的位置和触球后的恢复动作入手。这里的实验研究参考动作跟踪，结果来自 MuJoCo 回放。", "url": "concepts/football.html#football"}, {"id": "kick", "title": "跟踪误差", "section": "人形机器人与灵巧手", "tags": "跟踪误差 为什么踢球动作跟不上？", "questions": ["为什么踢球动作跟不上？"], "answer": "MuJoCo 回放中，机器人初始朝向和参考动作相差约 92°。只对齐起始朝向，平均关节角误差就从 16.52° 降到 7.62°。这是仿真回放的结果。", "url": "concepts/football.html#kick"}, {"id": "imitation", "title": "策略学习", "section": "人形机器人与灵巧手", "tags": "策略学习 模仿学习与强化学习差在哪？", "questions": ["模仿学习与强化学习差在哪？"], "answer": "行为克隆属于模仿学习，从示范中的状态和动作配对里学下一步。强化学习用试错和奖励调整策略。比如踢腿时，除了模仿摆腿，还要学会用支撑腿维持平衡。", "url": "concepts/football.html#imitation"}, {"id": "simReal", "title": "迁移到真机", "section": "人形机器人与灵巧手", "tags": "迁移到真机 从仿真到真机要解决什么问题？", "questions": ["从仿真到真机要解决什么问题？"], "answer": "先在不同仿真器中用相同输入核对关节顺序、坐标、控制周期和动作缩放，检查延迟与执行器差异。迁到 G1 时还要核对实际接口和保护条件。跨仿真结果与真实硬件记录分别评价。", "url": "concepts/football.html#simReal"}, {"id": "capture", "title": "人体动作采集", "section": "人形机器人与灵巧手", "tags": "人体动作采集 动捕数据是怎么采的？", "questions": ["动捕数据是怎么采的？"], "answer": "现场用诺亦腾设备和 PN Studio 采集舞蹈、功夫动作。人的骨架与 G1 的关节结构不同，采完还要做动作重定向，才能得到机器人可用的参考。", "url": "concepts/mocap.html#capture"}, {"id": "retarget", "title": "重定向", "section": "人形机器人与灵巧手", "tags": "重定向 怎么把人的动作转到 G1？", "questions": ["怎么把人的动作转到 G1？"], "answer": "这里说的西湖模型承担动作重定向。可以看 AMASS 动作映射到双腿 12 个关节的 MuJoCo 回放。输出是参考动作，站稳和跟上节拍还需要控制策略。", "url": "concepts/mocap.html#retarget"}, {"id": "roleControl", "title": "重定向与控制", "section": "人形机器人与灵巧手", "tags": "重定向与控制 西湖模型能直接控制 G1 吗？", "questions": ["西湖模型能直接控制 G1 吗？"], "answer": "重定向负责把人体动作映射到机器人可表达的参考轨迹。执行策略还要结合机体状态和接触情况跟踪动作、保持平衡。演出动作编排、腿部行走策略和闭环控制验证要分别介绍。", "url": "concepts/mocap.html#roleControl"}, {"id": "g1Policy", "title": "G1 行走策略", "section": "人形机器人与灵巧手", "tags": "G1 行走策略 G1 行走策略控制几个关节？", "questions": ["G1 行走策略控制几个关节？"], "answer": "这份 G1 速度跟踪实验在 Isaac Gym 风格的环境里做 PPO 训练。策略以 50 Hz 输出双腿 12 个关节的位置偏移，底层 PD 跟踪目标。腰和手臂另行保持。该配置只覆盖腿部行走策略。", "url": "concepts/mocap.html#g1Policy"}, {"id": "g1Obs", "title": "策略输入与输出", "section": "人形机器人与灵巧手", "tags": "策略输入与输出 G1 的 47 维观测有哪些？", "questions": ["G1 的 47 维观测有哪些？"], "answer": "G1 行走策略输入共 47 维。机体角速度、投影重力、速度命令各 3 维，关节位置偏差、速度、上一拍动作各 12 维，再加步态相位的正弦和余弦 2 维。输出为双腿 12 个关节的位置偏移。", "url": "concepts/mocap.html#g1Obs"}, {"id": "g1Bench", "title": "跨仿真验证结果", "section": "人形机器人与灵巧手", "tags": "跨仿真验证结果 G1 的 60 秒测试结果如何？", "questions": ["G1 的 60 秒测试结果如何？"], "answer": "在这次 MuJoCo 无界面测试中，policy_bc_v7 在 60 秒里前进约 25.44 米，记录中没有倒地。这个数字来自仿真基准，不能当成真实场地上 G1 的行走距离。", "url": "concepts/mocap.html#g1Bench"}, {"id": "g1Path", "title": "从人体动作到 G1", "section": "人形机器人与灵巧手", "tags": "从人体动作到 G1 陈桐在人形机器人上做过什么？", "questions": ["陈桐在人形机器人上做过什么？"], "answer": "先用诺亦腾和 PN Studio 采集人体动作，清洗数据，再用西湖模型重定向到机器人骨架。训练与仿真验证后，实机适配还要核对关节映射、动作幅度和节拍。陈桐参与过 G1 动作部署和乐队联调。", "url": "concepts/mocap.html#g1Path"}, {"id": "dual", "title": "示教", "section": "本地模型与具身智能", "tags": "示教 双臂如何分工？", "questions": ["双臂如何分工？"], "answer": "以开盖为例，一只手固定杯身，另一只手旋转杯盖。要给两只手约定共同的操作坐标、进入下一步的条件和失败时的退出方式。这里用示意场景解释协作。", "url": "concepts/dual.html#dual"}, {"id": "act", "title": "动作块", "section": "本地模型与具身智能", "tags": "动作块 什么是动作块？", "questions": ["什么是动作块？"], "answer": "ACT 可以一次预测一段相邻动作。推理和通信需要时间，真正取用指令时要对准当前时刻，跳过已经过期的步骤。", "url": "concepts/dual.html#act"}, {"id": "pi", "title": "VLA", "section": "本地模型与具身智能", "tags": "VLA π0.5 是怎么训练的？", "questions": ["π0.5 是怎么训练的？"], "answer": "VLA 把图像、语言指令和机器人状态联系到动作。以 π 系列为例，示教里的多视角画面、手腕视角和关节状态要与动作对齐，才能用后续动作做监督。专题另外标出了本地离线推理实验。", "url": "concepts/dual.html#pi"}, {"id": "vlaWork", "title": "VLA 项目进展", "section": "本地模型与具身智能", "tags": "VLA 项目进展 他的 VLA 项目做到了什么程度？", "questions": ["他的 VLA 项目做到了什么程度？"], "answer": "已有 OpenPI 在本机的离线动作推理与时序回放，SmolVLA 的仿真执行实验，以及 SR5 实机视觉抓取作为工程参照。对照时重点看模型输出的动作块何时可用、夹爪指令是否错拍。没有把这些实验合并成实机 VLA 全流程成功率。", "url": "concepts/dual.html#vlaWork"}, {"id": "srVla", "title": "从视觉伺服到 VLA", "section": "本地模型与具身智能", "tags": "从视觉伺服到 VLA 奶茶机器人已经用 VLA 全程操作了吗？", "questions": ["奶茶机器人已经用 VLA 全程操作了吗？"], "answer": "SR5 实机验证的是目标检测、视觉伺服和受约束的抓取流程。VLA 可以先从示教记录学习动作，再对照现有技能执行结果做离线评估。现有证据不能证明模型已经在真机上自主完成整套奶茶制作。", "url": "concepts/dual.html#srVla"}, {"id": "vlmScore", "title": "具身 VLM 测试结果", "section": "本地模型与具身智能", "tags": "具身 VLM 测试结果 具身视觉模型微调后进步了多少？", "questions": ["具身视觉模型微调后进步了多少？"], "answer": "Qwen3-VL 具身问答在同一组 139 道独立测试题中，答对数从 94 变为 95。8 题改对，7 题退步，净增 1 题。应检查哪些题退步，并用更多独立场景验证。小桐的博客问答使用另一套评测。", "url": "concepts/dual.html#vlmScore"}, {"id": "vla", "title": "夹爪时序", "section": "本地模型与具身智能", "tags": "夹爪时序 夹爪为何提前了一拍？", "questions": ["夹爪为何提前了一拍？"], "answer": "看第 186 帧，两次执行取了不同动作块中的指令。0.56507 和 0.47797 分处 0.5 阈值两侧，夹爪因此提前切换。这个差异出现在离线回放的执行时序里。", "url": "notes/vla.html#vla"}, {"id": "collab", "title": "十个协作案例", "section": "十个协作案例", "tags": "十个协作案例 Codex 协作案例有哪些？", "questions": ["Codex 协作案例有哪些？"], "answer": "十个案例覆盖定位、街景导航、OpenPI、力反馈、航测补拍、手腕协同、抓取、水下导航、多机调度和动作重定向。案例注明实验条件，详细内容可在项目库展开查看。", "url": "projects.html#collab"}, {"id": "case01", "title": "重定位为何失准", "section": "十个协作案例", "tags": "重定位为何失准 两条定位轨迹为什么会一起偏？", "questions": ["两条定位轨迹为什么会一起偏？"], "answer": "两条分支可能带着同一个初始高度错误，彼此接近仍会偏离真实位置。NTU VIRAL 的同一段 100 扫离线回放中，沿用原初值重置的三维位置 RMSE 为 4.532 米，修正高度后为 0.166 米。这个对照只覆盖已见片段。", "url": "projects.html#case01"}, {"id": "case02", "title": "VLN 批量一致性", "section": "十个协作案例", "tags": "VLN 批量一致性 同一条导航指令为什么改变批量结果也变了？", "questions": ["同一条导航指令为什么改变批量结果也变了？"], "answer": "48 段 UrbanNav 街景视频各比较 3 对批量。要求词元与 30 个轨迹点全部一致，整批解码有 67/144 对达标，只把增量注意力的上下文计算改为逐条后为 86/144，全程逐条为 144/144。这里只测离线一致性。", "url": "projects.html#case02"}, {"id": "case03", "title": "OpenPI 提速与错拍", "section": "十个协作案例", "tags": "OpenPI 提速与错拍 OpenPI 推理提速后夹爪就更准时吗？", "questions": ["OpenPI 推理提速后夹爪就更准时吗？"], "answer": "本地 GPU 离线对照的 510 对调用中，P95 从 142.60 降至 131.51 毫秒，P99 却从 471.35 升至 516.44 毫秒。第 186 帧实际取到不同动作块，夹爪指令跨过阈值。评价时还要看尾延迟和执行时刻。", "url": "projects.html#case03"}, {"id": "case04", "title": "送达与受力", "section": "十个协作案例", "tags": "送达与受力 送达次数相同，受力也一样吗？", "questions": ["送达次数相同，受力也一样吗？"], "answer": "在 MuJoCo 搬运仿真中，测力延迟从 10 增至 30 毫秒，两组都送达 308/360 次。送达且超过 3 N 比较线的行程从 0 增至 22 次。该比较线只用于仿真分析，不能当成实物安全标准。", "url": "projects.html#case04"}, {"id": "case05", "title": "补拍机位选择", "section": "十个协作案例", "tags": "补拍机位选择 无人机补拍越多就越好吗？", "questions": ["无人机补拍越多就越好吗？"], "answer": "用 Bellus 公开数据的同一批 30 张航片，两种方案各补 6 张。17 个弱区里，两种方法的几何机会分别为 104 和 249，深度复核通过像素的净变化却是增加 43 和减少 29。更多候选视角未必带来更多有效深度。", "url": "projects.html#case05"}, {"id": "case06", "title": "腕手协同", "section": "十个协作案例", "tags": "腕手协同 因时右手的腕手协同改善了什么？", "questions": ["因时右手的腕手协同改善了什么？"], "answer": "在离线运动学实验中，32 组留出扰动各观察 12 帧，三指持续靠近目标表面的达标帧由 0/384 增至 128/384。这里检查几何关系，没有测得真实抓持力。", "url": "projects.html#case06"}, {"id": "case07", "title": "补看与撤回", "section": "十个协作案例", "tags": "补看与撤回 补看一眼会改变抓取决策吗？", "questions": ["补看一眼会改变抓取决策吗？"], "answer": "GraspNet 场景与 UR5e 模型的 MuJoCo 配对仿真中，63 次补看改变 3 次目标身份判断，最终动作改变 0 次。识别更明确以后，撤回路径仍需满足执行条件。没有由此证明真机交付率改善。", "url": "projects.html#case07"}, {"id": "case08", "title": "水下导航恢复", "section": "十个协作案例", "tags": "水下导航恢复 水下恢复定位后能沿旧航线走吗？", "questions": ["水下恢复定位后能沿旧航线走吗？"], "answer": "水下回放先检查当前位置和旧航线能否接上。70 组历史计时中，每步重建与按需重建分别触发 2,138 次和 48 次。两者各声明完成 6 次，仅 3 次得到参考支持。数据来自同源回放，不能推断实机收益。", "url": "projects.html#case08"}, {"id": "case09", "title": "多机争门", "section": "十个协作案例", "tags": "多机争门 四车堵在门口是否无解？", "questions": ["四车堵在门口是否无解？"], "answer": "CPU 栅格仿真里，四机单门场景中两组方案的全队完成数为 6/20 和 20/20。选定案例中的 CBS 耗尽 384 个高层节点预算，只能说明在预算内没求出来。永久堵门时后一方案也是 0/15。", "url": "projects.html#case09"}, {"id": "case10", "title": "灵巧手落点", "section": "十个协作案例", "tags": "灵巧手落点 指尖离剪刀很近就算对准了吗？", "questions": ["指尖离剪刀很近就算对准了吗？"], "answer": "DexYCB 离线运动学回放里，食指指垫离剪刀网格仅 1.70 毫米，但网格上的对应点距人手示教落点 30.41 毫米。靠近表面与对准目标位置是两种指标，此帧也没有证明真实接触或抓稳。", "url": "projects.html#case10"}, {"id": "academic", "title": "学术笔记", "section": "行业阅读与手记", "tags": "学术笔记 平时研究哪些机器人技术？", "questions": ["平时研究哪些机器人技术？"], "answer": "学术笔记围绕特斯拉三维占用、羽龙击球时间、宇树关节控制、智元动作学习、Figure 分层控制和 π 系列训练展开。各条目附有公开出处。", "url": "concepts/academic.html#academic"}, {"id": "tesla", "title": "特斯拉", "section": "行业阅读与手记", "tags": "特斯拉 特斯拉的三维占用怎么理解？", "questions": ["特斯拉的三维占用怎么理解？"], "answer": "特斯拉的一份泊车专利把空间分成小体素，用视觉估计哪些位置被占据。保留高度信息，就能区分悬在空中的横梁与落地障碍。这是基于专利的阅读笔记。", "url": "concepts/academic.html#tesla"}, {"id": "yulong", "title": "羽龙一号", "section": "行业阅读与手记", "tags": "羽龙一号 羽龙怎样赶上来球？", "questions": ["羽龙怎样赶上来球？"], "answer": "羽龙笔记从预计触拍的时刻往回算。先扣掉移动、挥拍和控制执行所需时间，剩下的才是感知和决策的时间预算。这个推算用于理解公开演示，内部控制参数没有披露。", "url": "concepts/academic.html#yulong"}, {"id": "unitree", "title": "宇树", "section": "行业阅读与手记", "tags": "宇树 宇树如何控制关节力矩？", "questions": ["宇树如何控制关节力矩？"], "answer": "在宇树公开的 MuJoCo 示例里，策略给出目标位置，控制器用位置和速度误差算力矩。即使两个关节离目标一样远，已经快速接近目标的那个也需要更多阻尼。", "url": "concepts/academic.html#unitree"}, {"id": "agibot", "title": "智元", "section": "行业阅读与手记", "tags": "智元 智元怎么从人类视频学习？", "questions": ["智元怎么从人类视频学习？"], "answer": "智元 GO-1 先从画面变化学中间表示，再用带动作标注的机器人示教建立控制联系。这样可以利用大量没有电机读数的人类视频。", "url": "concepts/academic.html#agibot"}, {"id": "figure", "title": "Figure", "section": "行业阅读与手记", "tags": "Figure Figure 三层动作怎么分工？", "questions": ["Figure 三层动作怎么分工？"], "answer": "按 Figure 公开资料，Helix 02 的 S2 理解任务，S1 以 200 Hz 给出全身关节目标，S0 以 1 kHz 处理平衡、接触与协调。三层工作在不同时间尺度上。", "url": "concepts/academic.html#figure"}, {"id": "ki", "title": "知识隔离", "section": "行业阅读与手记", "tags": "知识隔离 π0.5 的知识隔离是什么？", "questions": ["π0.5 的知识隔离是什么？"], "answer": "在 π₀.₅ + KI 的训练中，离散动作词元帮助视觉语言主干学习，连续动作专家生成细致动作。笔记重点对照两条训练路径中梯度能传到哪些模块。", "url": "concepts/academic.html#ki"}, {"id": "notes", "title": "归档", "section": "行业阅读与手记", "tags": "归档 技术手记写了什么？", "questions": ["技术手记写了什么？"], "answer": "四篇手记分别讲纸杯抓取、定位偏差、夹爪时序和力反馈。可以先看纸杯那篇，从一次主动停止下抓的判断，一直看到标定排查和复测。", "url": "notes.html#notes"}, {"id": "loc", "title": "定位偏差", "section": "行业阅读与手记", "tags": "定位偏差 两条轨迹怎么一起错了四米？", "questions": ["两条轨迹怎么一起错了四米？"], "answer": "离线回放中，初始水平偏差只有 0.112 米，高度却低了 4.443 米。两条轨迹带着同一份偏差，互相比较时差值仍在限内，所以还要对照独立参考。", "url": "notes/loc.html#loc"}];
const markup="<style>:host{\n  all:initial;position:fixed;z-index:43;display:block;color:#f5f6fc;\n  --gap:clamp(12px,1.4vw,22px);--sz:clamp(60px,4.9vw,72px);\n  --edge:max(var(--gap),env(safe-area-inset-right,0px));--base:max(var(--gap),env(safe-area-inset-bottom,0px));\n  right:var(--edge);bottom:var(--base);direction:ltr;color-scheme:dark;\n  font:400 15px/1.6 DM,-apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",system-ui,sans-serif;\n  text-align:left;letter-spacing:normal;-webkit-font-smoothing:antialiased;\n}\n:host([planet]:not([open])){bottom:calc(var(--base) + 84px)}\n:host([hidden]),[hidden]{display:none!important}\n*{box-sizing:border-box}\nbutton,input,a{border:none;appearance:none;padding:0;margin:0;font:inherit;color:inherit;text-decoration:none;background:none;outline:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}\nbutton,a{cursor:pointer}\nbutton:focus-visible,a:focus-visible{outline:2px solid #bcdcff;outline-offset:2px}\nbutton{display:grid;place-items:center;transition:background .18s,transform .18s,color .18s}\nbutton:active:not(:disabled){transform:scale(.96)}\n.widget{position:relative;isolation:isolate}\n.launch{position:relative;width:var(--sz);height:var(--sz);border-radius:50%;touch-action:manipulation;\n  background:radial-gradient(circle at 48% 58%,#feedd9 4%,#ead5d5 37%,#c5d5f6 58%,#aeb9dd 68%,#75748d 80%);\n  border:1px solid #fff9;box-shadow:0 0 0 3px #67769442,0 6px 20px #05082155,inset 0 2px 5px #fffe,inset 0 -4px 6px #6e476e88}\n.badge{width:42%;position:absolute;right:-6%;bottom:-1%;z-index:3;color:#f7faff;filter:drop-shadow(0 1px 3px #14182c75)}\n.tooltip{position:absolute;right:calc(100% + 13px);white-space:nowrap;border-radius:100px;font-size:13px;\n  padding:6px 14px;letter-spacing:.035em;background:#141623eb;border:1px solid #ffffff26;opacity:0;\n  transform:translateX(5px);pointer-events:none;transition:opacity .18s,transform .18s;box-shadow:0 3px 18px #0a0c1726}\n.launch:is(:hover,:focus-visible) .tooltip{opacity:1;transform:none}\n.face{position:absolute;display:block;aspect-ratio:1;border-radius:50%;width:calc(var(--sz) * 1.03);height:auto;top:50%;left:50%;transform:translate(-50%,-52%);pointer-events:none;z-index:2}\n.portrait{display:block;overflow:visible;width:100%;height:auto;}\n#chat{position:relative;display:flex;flex-direction:column;width:min(386px,calc(100vw - 2 * var(--edge)));\n  height:min(528px,calc(var(--avail,100dvh) - var(--base) - max(14px,env(safe-area-inset-top,0px))));\n  border-radius:29px;border:1px solid #ffffff38;overflow:hidden;isolation:isolate;\n  background:radial-gradient(ellipse 95% 57% at 12% 0%,#53629955,transparent 89%),\n             radial-gradient(ellipse 90% 56% at 110% 13%,#b5644342,transparent 89%),#11131df7;\n  box-shadow:inset 0 1px #ffffff12,0 22px 72px #0304106b,0 3px 12px #07081455;\n  -webkit-backdrop-filter:blur(28px) saturate(135%);backdrop-filter:blur(28px) saturate(135%)}\n.widget.open .face{pointer-events:auto;top:108px;width:124px;transform:translate(-50%,-50%)}\n.widget.open.talk .face{top:45px;left:57px;width:78px}\n.top{position:relative;display:flex;flex:none;align-items:center;gap:6px;padding:15px 15px 6px 20px;z-index:1}\n.name{margin-right:auto;display:flex;align-items:center;gap:7px;letter-spacing:.04em;font-size:13px;font-weight:550;color:#e4e7f7}\n.top button{width:32px;height:32px;border-radius:50%;background:#ffffff10;color:#e7e7ed}\n.top button:hover{background:#fff2}\n.top svg,.send svg,.samples svg,.source svg,.more svg{display:block;width:19px;height:19px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}\n.name svg{stroke-width:1.5;color:#d0d6fe;width:21px;height:21px}\n.body{min-height:0;flex:1;display:flex;flex-direction:column}\n.welcome{position:relative;text-align:center;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:120px 19px 0}\n.orbit{position:absolute;top:43px;width:196px;height:38px;border-radius:50%;border:1px solid #d1dfff45;transform:rotate(-14deg);\n  background:linear-gradient(150deg,#91abfd0a,transparent 60%);box-shadow:0 0 28px #91abfd13}\n.orbit:before,.orbit:after,.orbit i{content:\"\";position:absolute;border-radius:50%;background:#ffe2cd;box-shadow:0 0 8px #ffc198}\n.orbit:before{width:6px;height:6px;right:3%;top:14%}\n.orbit:after{width:4px;height:4px;left:10%;top:74%;background:#f4f8ff;box-shadow:0 0 9px 2px #92baff}\n.orbit i:nth-child(1){width:3px;height:3px;top:-88%;left:15%}\n.orbit i:nth-child(2){width:2px;height:2px;top:158%;right:6%}\n.orbit i:nth-child(3){width:2px;height:2px;bottom:-48%;left:-16%}\nh2,p{margin:0}\nh2{font-size:25px;font-weight:620;line-height:1.4;letter-spacing:.01em;text-indent:.55em}\nh2 span{color:#ffb6a0}\n.welcome p{margin-top:4px;font-size:14px;color:#bdc2d4}\n.samples{display:grid;gap:8px;width:100%;margin:21px 0 0}\n.samples button,.source{display:flex;text-align:left;gap:11px;padding:0 13px;height:46px;border-radius:15px;font-size:14px;line-height:1.4;\n  background:#e6ebff0a;border:1px solid #edf2ff17;align-items:center;transition:background .18s,border-color .18s}\n.samples button:hover,.source:hover,.more button:hover{background:#b6c7fb20;border-color:#bbcbff45}\n.samples svg:first-child{color:#b4caff;flex:none;stroke-width:1.55}\n.samples button:nth-child(2) svg:first-child{color:#ffc3a9}\n.samples button:nth-child(3) svg:first-child{color:#c7baff}\n.samples button svg:last-child,.source svg:last-child{margin-left:auto;flex:none;width:16px;height:16px;color:#bcc1d8}\n.bottom{padding:14px 17px 12px;flex:none}\nform{display:flex;align-items:center;border-radius:26px;border:1px solid #f4f6ff33;background:#05071183;padding:6px 7px 6px 16px;gap:6px;transition:border-color .2s,box-shadow .2s}\nform:focus-within{border-color:#b6ccff87;box-shadow:0 0 0 3px #a4bffc12}\ninput{flex:1;min-width:0;width:0;line-height:1.55;caret-color:#cbdaff}\ninput::placeholder{color:#a3a8bb}\n.send{height:34px;width:34px;border-radius:50%;background:#c8d9ff;color:#111427}\n.send svg{width:21px;height:21px;stroke-width:2.15}\n.send:disabled{cursor:default;background:#363b4b;color:#abb3c9}\n.send:enabled:hover{background:#edf2ff}\n.caption{display:flex;gap:6px;align-items:center;justify-content:center;margin-top:9px;font-size:11px;line-height:1.55;letter-spacing:.028em;color:#a5aabc}\n.caption i{display:none;width:5px;height:5px;border-radius:50%}\n.caption[data-mode] i{display:block;background:#b8c3d7}\n.caption[data-mode=\"written\"] i{background:#8ae5c7;box-shadow:0 0 7px #68e9bf55}\n.talk .top{border-bottom:1px solid #f4f7ff14;padding:28px 15px}\n.talk .name{padding-left:97px;font-size:17px;color:white}\n.talk .name svg{display:none}\n.messages{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#bbc6e12b transparent;padding:16px 18px 3px;overflow-wrap:anywhere}\n.ask{margin:0 0 16px auto;width:fit-content;max-width:90%;padding:9px 15px;line-height:1.55;color:#151935;background:linear-gradient(120deg,#e0e8ff,#bacfff);border-radius:17px 17px 4px 17px}\n.response{line-height:1.77;color:#eeeef6;padding:0 2px;margin-bottom:16px}\n.response p{white-space:pre-wrap}\n.source{color:#d1ddff;padding:8px 11px;height:auto;margin-top:12px;gap:8px;font-size:13px;background:#a5baff0c}\n.source svg:first-child{width:17px;height:17px;flex:none}\n.more{display:flex;flex-wrap:wrap;gap:6px;margin:9px 0 5px}\n.more button{font-size:12px;line-height:1.4;text-align:left;padding:7px 11px;border-radius:16px;color:#d0d6ea;display:flex;gap:5px;border:1px solid #e3eaff25}\n.more svg{width:13px;height:13px}\n.wait{display:flex;align-items:center;gap:5px;color:#bac4de;font-size:13px;margin:12px 0}\n.wait i{width:5px;height:5px;border-radius:50%;background:#c1d2ff}\n.wait i:last-child{margin-right:4px}\n@media(max-width:680px),(max-height:510px){\n  :host{--gap:10px;--sz:52px}\n  :host([planet]:not([open])){bottom:auto;top:max(80px,12dvh)}\n  #chat{border-radius:24px}\n  input{font-size:16px}\n}\n@media(max-width:360px){\n  .samples button{font-size:13px;gap:6px;padding:0 9px}\n  .welcome{padding-inline:12px}.bottom{padding-inline:12px}\n  .top{padding-left:14px}\n}\n:host([short]) .widget.open .face{width:52px;top:31px;left:41px}\n:host([short]) .welcome{padding:0 14px;overflow:auto;justify-content:start}\n:host([short]) h2,:host([short]) .welcome p,:host([short]) .orbit,:host([short]) .caption,:host([short]) .name svg{display:none}\n:host([short]) .widget .name{padding-left:59px}\n:host([short]) .top{padding-block:12px}\n:host([short]) .widget.talk .face{top:29px}\n:host([short]) .samples{margin:2px 0;gap:6px}\n:host([short]) .samples button{height:39px}\n:host([short]) .bottom{padding-block:9px}\n@media(prefers-reduced-motion:no-preference){\n  .face{transition:top .38s cubic-bezier(.2,.82,.29,1),left .38s cubic-bezier(.2,.82,.29,1),width .38s cubic-bezier(.2,.82,.29,1)}\n  .widget:not(.open) .portrait{animation:breathe 5.6s ease-in-out infinite}\n  #chat{transform-origin:bottom right;animation:open .32s cubic-bezier(.16,1,.3,1)}\n  .response,.ask,.more,.samples button{animation:appear .32s ease-out backwards}\n  .samples button:nth-child(1){animation-delay:.08s}\n  .samples button:nth-child(2){animation-delay:.13s}\n  .samples button:nth-child(3){animation-delay:.18s}\n  .wait i{animation:beat 1s infinite}\n  .wait i:nth-child(2){animation-delay:.15s}\n  .wait i:nth-child(3){animation-delay:.3s}\n}\n@keyframes open{from{opacity:0;transform:scale(.85) translateY(12px)}}\n@keyframes appear{from{opacity:0;transform:translateY(6px)}}\n@keyframes breathe{50%{transform:translateY(-2.5%)}}\n@keyframes heart{50%{transform:scale(1.09) translateY(-2px)}}\n@keyframes beat{0%,60%,100%{opacity:.52;transform:none}30%{opacity:1;transform:translateY(-3px)}}\n@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}\n.launch{touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n:host([left]){left:max(var(--gap),env(safe-area-inset-left,0px));right:auto}\n:host([left]) .tooltip{right:auto;left:calc(100% + 13px)}\n:host([left]) #chat{transform-origin:bottom left}\n:host([dragging]) .tooltip{opacity:0!important}\n:host([dragging]) .launch{cursor:grabbing}\n/* Keep the same glasses, hair, hands and palette as the main portrait. */\n.widget.open .face:active{transform:translate(-50%,-50%) scale(.975)}\n.widget.open .face:before{content:\"\";position:absolute;z-index:-1;inset:6%;border-radius:50%;background:#f5c4fc2b;box-shadow:0 0 20px 10px #e5c3fe24}\n.face:focus-visible{outline-offset:-1px}\n.face .portrait{pointer-events:none;user-select:none}\n.face #head{transform-origin:92px 150px}\n.face .palm{transform-origin:150px 148px}\n.face .gift{transform-origin:92px 162px}\n.face .pose,.face .pupilStar{opacity:0;transition:opacity .14s ease}\n.face .pose{transform-box:fill-box;transform-origin:center}\n.face .pupilStar{transform-box:fill-box;transform-origin:center}\n[data-mood=hello] .wave,[data-mood=reading] :is(.chin,.thought),\n[data-mood=puzzled] :is(.chin,.unsure),[data-mood=love] :is(.hug,.hearts),\n[data-mood=stars] :is(.twinkles,.pupilStar),[data-mood=reply] .twinkles,\n[data-mood=joy] #surprise{opacity:1}\n:is([data-mood=reading],[data-mood=puzzled],[data-mood=typing]) #loveMark{opacity:0}\n[data-mood=love] #hands,[data-mood=love] #loveMark{opacity:0}\n:is([data-mood=hello],[data-mood=reading],[data-mood=puzzled]) #hands path:nth-child(even){opacity:0}\n[data-mood=reading] #head{transform:rotate(-5deg)}\n[data-mood=puzzled] #head{transform:rotate(-9deg)}\n[data-mood=typing] #head{transform:translateY(3px) rotate(3deg)}\n[data-mood=hello] #head{transform:rotate(-5deg)}\n@media(prefers-reduced-motion:no-preference){\n  .face #head{transition:transform .3s ease-out}\n  .face #hands path:nth-child(even){transition:opacity .12s ease}\n  .face #loveMark{transform-box:fill-box;transform-origin:center;animation:heart 2.7s ease-in-out infinite}\n  .face #hands{transition:opacity .14s ease}\n  [data-mood=hello] .palm{animation:helloPalm .46s ease-in-out 4}\n  [data-mood=hello] .wave{animation:handIn .32s cubic-bezier(.12,.75,.3,1.24) both}\n  [data-mood=hello] #head{animation:greet 1.38s ease-out both}\n  [data-mood=reading] #head{animation:ponder 2.25s ease-in-out infinite}\n  [data-mood=reading] .thought{animation:popIn .32s cubic-bezier(.12,.75,.3,1.28) both}\n  [data-mood=reading] .thought g:last-child circle{animation:thoughtDots 1.08s ease-in-out infinite}\n  [data-mood=reading] .thought g:last-child circle:nth-child(2){animation-delay:.15s}\n  [data-mood=reading] .thought g:last-child circle:nth-child(3){animation-delay:.3s}\n  [data-mood=reply] #head{animation:affirm .7s ease-in-out}\n  [data-mood=reply] .twinkles{animation:glowIn 1.65s .21s ease both}\n  [data-mood=puzzled] .unsure{animation:puzzle .61s ease-out}\n  [data-mood=love] .gift{animation:thump .88s ease-in-out 2}\n  [data-mood=love] .hearts{animation:heartsUp 1.8s ease both}\n  [data-mood=love] .hug{animation:handIn .36s cubic-bezier(.12,.75,.3,1.28) both}\n  [data-mood=love] #head{animation:affirm .74s}\n  [data-mood=stars] #head{animation:notice .65s ease-out}\n  [data-mood=stars] .twinkles{animation:shine .75s ease-in-out 2 alternate}\n  [data-mood=joy] #head{animation:giggle .46s ease-in-out 3}\n  [data-mood=joy] #surprise{animation:heartsUp 1.6s ease both}\n}\n@keyframes helloPalm{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(17deg)}}\n@keyframes greet{0%{transform:translateY(1px)}32%{transform:translateY(-4px) rotate(-8deg)}66%{transform:rotate(3deg)}100%{transform:rotate(-5deg)}}\n@keyframes handIn{from{transform:translate(-4px,11px) scale(.8);opacity:0}}\n@keyframes popIn{from{transform:translate(-4px,8px) scale(.55);opacity:0}}\n@keyframes ponder{0%,100%{transform:rotate(-5deg)}50%{transform:translateY(-2px) rotate(3deg)}}\n@keyframes thoughtDots{0%,60%,100%{transform:none;opacity:.55}30%{transform:translateY(-4px);opacity:1}}\n@keyframes puzzle{0%{opacity:0;transform:translateY(7px) scale(.6)}55%{transform:translateY(-4px) rotate(13deg) scale(1.1)}}\n@keyframes affirm{30%{transform:translateY(5px) rotate(1.6deg)}67%{transform:translateY(-3px) rotate(-2.3deg)}}\n@keyframes glowIn{0%,100%{opacity:0;transform:translateY(6px) scale(.78)}43%,62%{opacity:1;transform:translateY(-4px) scale(1.02)}}\n@keyframes heartsUp{0%{opacity:0;transform:translateY(18px) scale(.8)}26%,62%{opacity:1}100%{opacity:0;transform:translateY(-28px) scale(1.05)}}\n@keyframes thump{0%,40%,100%{transform:scale(1)}21%{transform:scale(1.11)}52%{transform:scale(1.06)}}\n@keyframes giggle{0%,100%{transform:none}44%{transform:translateY(-6px) rotate(-3deg)}74%{transform:translateY(2px) rotate(2deg)}}\n@keyframes notice{35%{transform:translateY(-6px) rotate(5deg)}72%{transform:translateY(2px) rotate(-2deg)}}\n@keyframes shine{0%{opacity:.46;transform:scale(.88)}50%{opacity:1;transform:translateY(-2px) scale(1.03)}}\n.response>small{display:block;font-size:12px;line-height:1.6;color:#b8bfd2;margin-top:6px}\n.references,.directory{margin-top:11px;color:#d5e0ff;line-height:1.55;font-size:13px}\n.references summary,.directory summary{cursor:pointer;background:#bed0ff0d;border-radius:13px;padding:9px 12px;border:1px solid #e3eaff20}\n.references summary:hover,.directory summary:hover{background:#b6c7fb20}\n.references>div{padding:9px 9px 0;font-size:12px;color:#c4c8d8}\n.directory>a,.directory>button{display:flex;align-items:center;justify-content:space-between;padding:9px 7px;gap:8px;text-align:left;border-bottom:1px solid #c3cbec1c;width:100%}\n.directory a:hover,.directory button:hover{background:#eff4ff0a}\n.directory small{font-size:11px;color:#b5bbcd;white-space:nowrap}\n\n.top .libraryButton{display:flex;align-items:center;gap:5px;width:auto;padding-inline:10px;color:#d4e0ff;\n border-radius:18px;font-size:12px;white-space:nowrap;background:#adc9ff13;border:1px solid #d3e3ff1c}\n.libraryButton svg{width:15px;height:15px}\n.top .libraryButton[disabled]{opacity:.48;cursor:wait}\n@media(max-width:342px){.top .libraryButton{width:32px;padding:0;justify-content:center}.libraryButton span{display:none}.talk .name{padding-left:84px}}\n.readingIndex .face{visibility:hidden}\n.kbSheet{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;min-height:0;\n background:radial-gradient(95% 60% at 0 0,#37405c8c,transparent),radial-gradient(80% 40% at 98% 4%,#582c315e,transparent),#131620;\n color:#f1f4fe;padding:16px 16px 0}\n.kbSheet svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round;stroke-linecap:round;flex:none}\n.kbHead{display:flex;align-items:center;justify-content:space-between;flex:none}\n.kbHead strong{font-size:16px;letter-spacing:.015em;font-weight:570}\n.kbHead button{background:#e6edff12;color:#eaf0ff;width:34px;height:34px;border-radius:50%}\n.kbBox{display:flex;align-items:center;flex:none;margin:13px 0 10px;gap:8px;padding:9px 13px;border-radius:14px;color:#abb6d1;\n background:#090e1a8f;border:1px solid #c0d0ff26}\n.kbBox:focus-within{border-color:#acc6ff88}\n.kbFind{font-size:15px;color:#f0f4ff}\n.kbFind::-webkit-search-cancel-button{cursor:pointer}\n.kbSummary{font-size:12px;line-height:1.5;color:#b9c1d6;margin:0 4px 5px}\n.kbList{overflow:auto;min-height:0;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#bbcaec48 transparent;\n padding:0 4px 10px;margin:0 -4px}\n.kbList button{display:flex;gap:12px;align-items:center;text-align:left;justify-content:flex-start;width:100%;\n border-bottom:1px solid #e0eaff13;padding:11px 4px;line-height:1.55}\n.kbList button:hover,.kbHead button:hover{background:#d9e3ff0d;border-radius:12px}\n.kbList button:focus-visible{outline-offset:-2px;border-radius:11px}\n.kbList button>svg{margin-left:auto;color:#9ea9c5;width:15px;height:15px}\n.kbList .kbGroup{padding-block:6px;min-height:43px}\n.kbGroup i{display:grid;place-items:center;width:29px;height:29px;border-radius:10px;background:#89aeff1e;color:#b7cfff}\n.kbGroup i svg{width:20px;height:20px}\n.kbGroup:nth-child(3n+2) i{background:#c2abff1d;color:#d2bcfa}\n.kbGroup:nth-child(3n+3) i{background:#ffb2911c;color:#ffc4a1}\n.kbGroup small{margin-left:auto;color:#aeb7cc;font:13px DM,sans-serif}\n.kbList .kbGroup>svg{margin:0}\n.kbItem>span{display:grid;gap:2px;min-width:0;overflow-wrap:anywhere}\n.kbItem small{font-size:12px;color:#a8b5d5;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}\n.kbEmpty{color:#b4bfd9;margin:25px 8px;line-height:1.85}\n.kbEvidence{margin-top:9px;color:#aab7d2;font-size:12px;line-height:1.65}\n.caption[data-mode=\"verified\"] i{background:#bdcdff}\n:host([short]) .kbSheet{padding-top:10px}\n:host([short]) .kbBox{margin:8px 0;padding-block:5px}\n@media(pointer:coarse){.kbFind{font-size:16px}}\n</style><section class=\"widget\" data-mood=\"idle\">\n  <button type=\"button\" class=\"launch\" aria-label=\"问小桐，打开项目助手\" aria-controls=\"chat\" aria-expanded=\"false\">\n    <span class=\"tooltip\">问小桐</span>\n    <svg class=\"badge\" viewBox=\"0 0 28 25\" aria-hidden=\"true\">\n      <path d=\"M7 19.2C3.6 17.8 1.6 15 1.6 11.2 1.6 5.3 6.7 1 14 1S26.5 5.3 26.5 11.2 21 21.3 14.4 21.3L11.9 21 6 24Z\" fill=\"currentColor\"/>\n      <g fill=\"#303657\"><circle cx=\"8.8\" cy=\"11.4\" r=\"1.5\"/><circle cx=\"14\" cy=\"11.4\" r=\"1.5\"/><circle cx=\"19.2\" cy=\"11.4\" r=\"1.5\"/></g>\n    </svg>\n  </button>\n  <section id=\"chat\" role=\"dialog\" aria-label=\"小桐的项目问答\" hidden>\n    <div class=\"top\">\n      <div class=\"name\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"6.8\"/><ellipse cx=\"12\" cy=\"12\" rx=\"11\" ry=\"3\" transform=\"rotate(-31 12 12)\"/></svg><span>项目助手</span></div>\n      <button type=\"button\" class=\"libraryButton\" aria-label=\"浏览个人知识库\" title=\"浏览个人知识库\" aria-expanded=\"false\"></button>\n      <button type=\"button\" class=\"clear\" title=\"重新开始\" aria-label=\"重新开始\" hidden><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 11a8.1 8.1 0 1 1 2.2 7M4 5.5v6h6\"/></svg></button>\n      <button type=\"button\" class=\"close\" title=\"收起\" aria-label=\"收起项目助手\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n    </div>\n    <div class=\"body\">\n      <div class=\"welcome\">\n        <div class=\"orbit\" aria-hidden=\"true\"><i></i><i></i><i></i></div>\n        <h2>嗨，我是小桐<span>。</span></h2>\n        <p>想了解陈桐的哪个项目？</p>\n        <div class=\"samples\" aria-label=\"试试这些问题\"></div>\n      </div>\n      <div class=\"messages\" role=\"log\" aria-label=\"项目问答\" aria-live=\"polite\" aria-relevant=\"additions text\" hidden></div>\n    </div>\n    <div class=\"bottom\">\n      <form autocomplete=\"off\">\n        <input type=\"text\" aria-label=\"项目问题\" placeholder=\"问我一个项目问题…\" maxlength=\"180\" enterkeyhint=\"send\" autocomplete=\"off\" spellcheck=\"false\">\n        <button class=\"send\" type=\"submit\" aria-label=\"发送问题\" disabled><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 19V5m-6 6 6-6 6 6\"/></svg></button>\n      </form>\n      <div class=\"caption\"><i></i><span>公开资料检索 · 对话仅在本页保留</span></div>\n    </div>\n  </section>\n  <button type=\"button\" class=\"face\" title=\"点点小桐，换个表情\" aria-label=\"和小桐打招呼，点按换表情\" disabled><svg class=\"portrait\" id=\"portrait\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 180 180\" fill=\"none\" stroke-linejoin=\"round\" stroke-linecap=\"round\" aria-hidden=\"true\">\n <defs>\n  <radialGradient id=\"skin\" cx=\".49\" cy=\".44\" r=\".58\">\n   <stop stop-color=\"#fff0df\"/><stop offset=\".76\" stop-color=\"#ffe2cf\"/><stop offset=\"1\" stop-color=\"#facdb6\"/>\n  </radialGradient>\n  <linearGradient id=\"fringe\" x1=\".3\" y1=\"0\" x2=\".75\" y2=\"1\">\n   <stop stop-color=\"#453633\"/><stop offset=\".52\" stop-color=\"#362926\"/><stop offset=\"1\" stop-color=\"#241814\"/>\n  </linearGradient>\n  <linearGradient id=\"shine\" x1=\".4\" y1=\"0\" x2=\".5\" y2=\"1\">\n   <stop stop-color=\"#b09490\"/><stop offset=\"1\" stop-color=\"#6c5652\" stop-opacity=\".15\"/>\n  </linearGradient>\n  <radialGradient id=\"blush\">\n   <stop stop-color=\"#ff897a\" stop-opacity=\".46\"/><stop offset=\"1\" stop-color=\"#ff9c8e\" stop-opacity=\"0\"/>\n  </radialGradient>\n  <linearGradient id=\"frame\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\">\n   <stop stop-color=\"#8b6154\"/><stop offset=\".56\" stop-color=\"#c59785\"/><stop offset=\"1\" stop-color=\"#986d5c\"/>\n  </linearGradient>\n  <linearGradient id=\"lens\" x1=\"0\" x2=\".25\" y1=\"0\" y2=\"1\">\n   <stop stop-color=\"#ca9989\" stop-opacity=\".13\"/><stop offset=\".42\" stop-color=\"#fff9f6\" stop-opacity=\".26\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\".13\"/>\n  </linearGradient>\n  <linearGradient id=\"iris\" x1=\"0\" y1=\"0\" x2=\".14\" y2=\"1\">\n   <stop stop-color=\"#251510\"/><stop offset=\".55\" stop-color=\"#3a241f\"/><stop offset=\"1\" stop-color=\"#81513e\"/>\n  </linearGradient>\n  <linearGradient id=\"sweater\" x1=\"0\" y1=\"0\" x2=\".05\" y2=\"1\">\n   <stop stop-color=\"#211714\"/><stop offset=\"1\" stop-color=\"#44312b\"/>\n  </linearGradient>\n  <linearGradient id=\"peach\" x1=\".2\" y1=\"0\" x2=\".7\" y2=\"1\">\n   <stop stop-color=\"#ffb0a2\"/><stop offset=\"1\" stop-color=\"#ff7868\"/>\n  </linearGradient>\n  <path id=\"heartShape\" d=\"M0 6.52C-2.3 4.85-9-1-7-5.1C-5.5-8.3-1.5-8.2 0-5.28C2.8-9.5 7.76-7.23 7.42-3.68C7.07 .25 2.3 4.8 0 6.52Z\" fill=\"url(#peach)\" stroke=\"#c95950\" stroke-width=\"1.1\"/>\n  <g id=\"eyeGem\">\n    <ellipse cx=\"0\" cy=\"0\" rx=\"7.82\" ry=\"8.48\" fill=\"url(#iris)\" stroke=\"#39201d\" stroke-width=\".65\"/>\n    <circle cy=\"-.7\" r=\"4.7\" fill=\"#211211\"/>\n    <path d=\"M-5 3Q-1 8.3 4.75 4\" stroke=\"#cd8963\" stroke-opacity=\".63\" stroke-width=\"1.12\"/>\n    <circle cx=\"2.45\" cy=\"-2.24\" r=\"1.65\" fill=\"#fffaf7\"/><circle cx=\"-3.3\" cy=\"1\" r=\".75\" fill=\"#fff7e6\" opacity=\".94\"/>\n  </g>\n  <clipPath id=\"leftAperture\"><path id=\"leftGate\" d=\"M48 105.6Q65 92.2 79 104.5Q65 117.3 48 105.6Z\"/></clipPath>\n  <clipPath id=\"rightAperture\"><path id=\"rightGate\" d=\"M104.4 104.5Q117 91 135.4 104Q121 116.8 104.4 104.5Z\"/></clipPath>\n </defs>\n <g id=\"sleeves\" stroke=\"#271713\" stroke-width=\"1.8\">\n   <path d=\"M60 153Q72 148 90 153Q113 150 123 155L125 173Q95 179 57 173Z\" fill=\"url(#sweater)\"/>\n   <path d=\"M77 157C82 166 99 168.4 106 157\" fill=\"#f1be9f\"/>\n   <path d=\"M55 157C43 174 59 178 70 175Q77 173 71 155M125 157C139 176 120 178 111 175Q104 173 112 155\" fill=\"url(#sweater)\"/>\n   <path d=\"M53 169Q62 173 71 169M110 169Q120 173 128 168M56 165Q62 168 71 165M111 165Q120 168 125 164\" stroke=\"#5e453d\" stroke-width=\".8\" opacity=\".7\"/>\n </g>\n <g id=\"head\">\n  <path d=\"M33 124Q19 109 26 90C20 60 37 30 87 28C146 26 173 62 154 117L145 132L143 124Q134 149 91 151Q53 154 41 128L39 138Q35 133 33 124Z\" fill=\"#291c19\" stroke=\"#231310\" stroke-width=\"1.8\"/>\n  <path d=\"M42 129Q33 127 32 115C30 107 37 105 43 111M139 128Q148 128 150 114C151 106 145 105 139 110\" fill=\"url(#skin)\" stroke=\"#341f1a\" stroke-width=\"1.9\"/>\n  <path d=\"M37 114L39 119M145 115L142 120\" stroke=\"#d69b84\" stroke-width=\"1.2\"/>\n  <path d=\"M39 89C33 61 50 30 91 29C132 29 149 57 144 96L142 119C141 140 123 154 104 158Q90 161 74 157C53 152 42 140 40 118Z\" fill=\"url(#skin)\" stroke=\"#301c18\" stroke-width=\"1.8\"/>\n  <path d=\"M43 105L43 80L65 42L92 42L111 42C126 45 135 56 137 81C131 54 120 45 93 48C71 46 70 51 68 67Q63 95 43 105Z\" fill=\"#d28570\" opacity=\".22\"/>\n  <g id=\"features\">\n   <ellipse cx=\"57\" cy=\"131\" rx=\"19\" ry=\"9\" fill=\"url(#blush)\"/><ellipse cx=\"128\" cy=\"130\" rx=\"19\" ry=\"9\" fill=\"url(#blush)\"/>\n   <path d=\"M52 133L55.3 129M56.2 133.3L59.5 129.3M124 132L127 128M128 132.2L131.2 128.1\" stroke=\"#db7d68\" stroke-width=\"1.6\" opacity=\".7\"/>\n   <g id=\"rouge\" opacity=\"0\">\n  <ellipse cx=\"58\" cy=\"131\" rx=\"18\" ry=\"11\" fill=\"url(#blush)\"/>\n  <ellipse cx=\"127\" cy=\"130\" rx=\"18\" ry=\"11\" fill=\"url(#blush)\"/>\n  <path d=\"M51 134l3-5m2 5 3-5m2 5 3-5m58 4 3-5m2 5 3-5m2 5 3-5\" stroke=\"#ee7767\" stroke-width=\"1.7\"/>\n</g><g id=\"brows\" fill=\"#39231e\">\n    <path d=\"M50 91C52 84 78 83 84 90Q85 91.5 82 91Q66 88 50 91\"/>\n    <path d=\"M99 90C105 84.6 130 81.2 136 89Q137 90.7 134 90Q119 88 100 91Q98 91 99 90\"/>\n   </g>\n   <path d=\"M40 100C42 92 59 90 74 91Q86 91 92 94Q100 90 119 90Q143 89 144 99Q145 123 119 124C96 125 99 101 93 99L90 99C84 99 88 125 62 125Q40 124 40 100Z\" fill=\"url(#lens)\"/>\n   <g id=\"eyes\">\n    <g clip-path=\"url(#leftAperture)\">\n     <path d=\"M44 94H84V115H44Z\" fill=\"#fffdf7\"/>\n     <g id=\"leftIris\" transform=\"translate(65.9 105.1)\"><use href=\"#eyeGem\"/><use class=\"pupilStar\" href=\"#glint\" transform=\"scale(.78)\"/></g>\n    </g>\n    <g clip-path=\"url(#rightAperture)\">\n     <path d=\"M102 93H140V115H102Z\" fill=\"#fffdf7\"/>\n     <g id=\"rightIris\" transform=\"translate(117.9 104.25)\"><use href=\"#eyeGem\"/><use class=\"pupilStar\" href=\"#glint\" transform=\"scale(.78)\"/></g>\n    </g>\n    <path id=\"leftLid\" d=\"M48 105.6Q65 92.2 79 104.5\" stroke=\"#2b1712\" stroke-width=\"1.98\"/>\n    <path id=\"rightLid\" d=\"M104.4 104.5Q117 91 135.4 104\" stroke=\"#2b1712\" stroke-width=\"1.98\"/>\n   </g>\n   <path d=\"M86 125Q92 130 98.4 125\" stroke=\"#9a5b49\" stroke-width=\".99\"/>\n   <path d=\"M89 129Q92 129.7 95 128.5\" stroke=\"#fff6ed\" stroke-width=\".8\"/>\n   <clipPath id=\"lipClip\"><path id=\"lipGate\"/></clipPath>\n<g clip-path=\"url(#lipClip)\" id=\"smileFill\">\n <path d=\"M69 127H115V152H69Z\" fill=\"#692936\"/>\n <ellipse id=\"tongue\" rx=\"10.8\" ry=\"5\" cx=\"93\" cy=\"147\" fill=\"#ff8b8c\"/>\n <path id=\"teeth\" d=\"M71 130H113Q94 143 71 130\" fill=\"#fffbf7\"/>\n</g><path id=\"mouth\" d=\"M78 135C83 138.6 102 138.8 108.4 133.4\" stroke=\"#713a30\" stroke-width=\"1.27\"/>\n   <path d=\"M89 142Q92 143.5 95 142\" stroke=\"#c98772\" stroke-width=\".85\"/>\n   <g stroke=\"#7b5649\" stroke-width=\".58\" opacity=\".55\">\n    <path d=\"M76 133L76 134.1M78 132.3L78 133.5M80 131.7L80 133M82 132L82 132.6M84 131L84 132.1M86 131L86 132M98 131L98 131.7M101 130.5L101 131.6M104 130.6L104 131.5M106 131L106 132M109 131.8L109 132.8\"/>\n    <path d=\"M74.2 154L74.5 155.5M78 155.2L78 156.5M82 155.5L82 156.5M85 156L85 157M88 156L88 158M90 155.7L90 157M93 156L93 158M96 155L96 156M99 156L99 157M102 155L102 156M107 153.8L107 155\"/>\n   </g>\n   <g id=\"glasses\">\n    <path d=\"M41 98L31 97L32 103L40 104M142 97L151 95L151 101L143 104M85 93Q92 92 99 93L97 100Q91.5 96 86 100Z\" fill=\"#c39480\" stroke=\"#885b4a\" stroke-width=\".88\"/>\n    <path d=\"M39.7 100.4C39.6 92.7 49 91.8 61 91.15C73 90.5 86.4 91.8 86 99.25C85.4 115 77 125 62 125C46 125 39.6 115.4 39.7 100.4ZM97.3 98.9C97.2 91.4 109.8 90.2 121 90C137 89.8 144.6 91 144 99.7C143 115 135 123.8 119.6 123.8C105 123.8 98.2 116.2 97.3 98.9Z\" stroke=\"url(#frame)\" stroke-width=\"1.65\"/>\n    <path d=\"M44 99Q46 96 54 95M103 97Q108 94 116 94\" stroke=\"#fffdf4\" stroke-width=\"1.45\" opacity=\".74\"/>\n    <path d=\"M45 114Q50 122 60 122M105 116Q111 121 117 121\" stroke=\"#fff6ed\" opacity=\".65\" stroke-width=\".8\"/>\n   </g>\n  </g>\n  <g id=\"hair\">\n   <path d=\"M32 119Q21 108 25 98Q20 103 18 113Q17 105 22 100Q14 102 11 95Q17 99 24 96Q15 96 12 86Q15 89 19 89C14 72 20 53 35 35C49 18 66 6 81 6C92 6 101 12 104 22Q121 10 134 24C149 30 155 46 157 56Q173 79 165 97Q164 87 162 85Q167 105 158 119Q161 108 158 104Q156 122 149 128Q155 119 150 106L147 96L143 96Q138 111 122 120C140 105 145 76 131 57Q121 41 93 46C81 44 70 46 68 54C68 74 64 84 52 90Q44 95 32 97L34 111Q31 110 32 119Z\" stroke=\"#221411\" stroke-width=\"1.65\" fill=\"url(#fringe)\"/>\n   <path d=\"M19 89C30 91 43 77 48 65C43 84 30 91 19 89M20 96C44 98 55 80 57 67C58 81 46 96 20 96M52 90C65 85 66 63 66 52Q69 32 78 30Q87 27 93 46Q65 39 68 57Q68 77 52 90M101 43C138 25 153 69 144 96Q143 35 101 43M143 51Q155 68 158 104Q151 77 143 51\" fill=\"#211411\" opacity=\".85\"/>\n   <path d=\"M19 88C23 65 44 58 55 30Q51 57 32 74Q43 67 51 56C42 78 28 84 19 88\" fill=\"#6b5754\" opacity=\".29\"/>\n   <path d=\"M17 90C34 94 54 77 57 49C56 75 41 99 17 90ZM93 45C81 8 54 25 53.4 64C51 23 82 1 93 45ZM93 45C99 18 128 19 145 43C124 24 105 26 93 45ZM133 45Q149 54 154 78Q150 52 133 45ZM122 49C135 55 134.8 75 136 86Q137 59 122 49\" fill=\"#160f0d\" opacity=\".59\"/>\n   <path d=\"M20 70C36 31 67 4 89 12C73 11 62 17 54 26L48 34L50 27C35 41 28 51 20 70ZM78 8Q99 9 102 28Q96 13 78 8ZM101 25Q118 11 131 23Q117 16 101 30ZM125 27Q146 27 154 54Q147 41 139 39L141 38Q135 31 125 27Z\" fill=\"url(#shine)\"/>\n   <path d=\"M28 62Q32 49 38 44L37 48L45 44Q41 51 37 57L34 56ZM57 48Q58 35 70 27Q64 35 62 45L61 41ZM83 27Q92 29 92.6 41Q90 31 83 27Z\" fill=\"#9a8382\" opacity=\".58\"/>\n   <path d=\"M61 49Q59 77 42 88M29 80C50 64 51 40 55 29M94 40Q109 15 131 27M95 38C99 22 92 15 80 15M108 34Q137 26 150 58M151 54Q164 71 162 90M34 98Q36 110 41 118\" stroke=\"#211613\" stroke-width=\".9\" opacity=\".81\"/>\n   <path d=\"M138 61C143 84 140 103 122 116C133 112 146 95 138 61M44 125Q42 117 38 113Q42 144 57 147Q46 140 44 125M142 116Q140 135 132 144Q142 136 142 116\" fill=\"#301e18\"/>\n   <path d=\"M13 89C28 98 47 84 52 75M21 76Q26 54 40 42M67 15Q90 2 101 23M147 45Q139 31 129 30\" stroke=\"#b29b95\" stroke-opacity=\".42\" stroke-width=\".65\"/>\n  </g>\n </g>\n <g id=\"hands\" stroke=\"#311d16\" stroke-width=\"1.8\" fill=\"url(#skin)\">\n  <path d=\"M70 160C68 163 57 162 52 157C46 151 48 143 54 142.8C61 141.8 73 153.7 70 160Z\"/>\n  <path d=\"M112 160C114 163 125 162 130 157C136 151 134 143 128 142.8C121 141.8 109 153.7 112 160Z\"/>\n  <path d=\"M53 143Q51.8 145 52.3 147.7M57.2 143.4Q56 145 56.4 148\" fill=\"none\" stroke=\"#995f4b\" stroke-width=\".78\"/><path d=\"M129 143Q130 145 129.7 147.7M125 143.4Q126 145 126.1 148\" fill=\"none\" stroke=\"#995f4b\" stroke-width=\".78\"/>\n </g>\n <g id=\"loveMark\"><use href=\"#heartShape\" transform=\"translate(30 148) rotate(-25) scale(1.12)\"/><path d=\"M39 153L44 155.5M37 159L43 159\" stroke=\"#dc756c\" stroke-width=\"1.5\"/></g>\n <g id=\"surprise\" opacity=\"0\"><use href=\"#heartShape\" transform=\"translate(155 140) rotate(18)\"/><use href=\"#heartShape\" transform=\"translate(168 126) rotate(26) scale(.56)\"/></g>\n<!-- Original 180 × 180 portrait coordinates. All gestures share the face's palette. -->\n<defs>\n  <linearGradient id=\"apricot\" x2=\".22\" y2=\"1\">\n    <stop stop-color=\"#ffbcab\"/><stop offset=\".42\" stop-color=\"#ff7576\"/><stop offset=\"1\" stop-color=\"#e8405a\"/>\n  </linearGradient>\n  <linearGradient id=\"starGold\" x2=\".4\" y2=\"1\">\n    <stop stop-color=\"#fffdeb\"/><stop offset=\".52\" stop-color=\"#ffe9a8\"/><stop offset=\"1\" stop-color=\"#ffaf66\"/>\n  </linearGradient>\n  <path id=\"glint\" d=\"M0-11C1.6-3.4 3.5-1.6 9 0C3.5 1.5 1.7 3 0 11C-1.6 3-3.5 1.6-9 0C-4-1.6-1.6-3 0-11Z\" fill=\"url(#starGold)\" stroke=\"#fff9d1\" stroke-width=\"1\"/>\n  <path id=\"sweet\" d=\"M0 14C-12 6-18 0-16-7C-14-15-4-16 0-9C4-16 14-15 16-7C18 0 13 6 0 14Z\" fill=\"url(#apricot)\" stroke=\"#9c3748\" stroke-width=\"1.3\"/>\n  <g id=\"bigHeart\">\n    <use href=\"#sweet\"/><path d=\"M-11-5Q-10-10-6.3-9\" stroke=\"#fff3e6\" stroke-width=\"2.25\"/>\n  </g>\n</defs>\n<g class=\"pose wave\">\n  <g stroke=\"#291a17\" stroke-width=\"2.15\">\n    <path d=\"M108 159Q120 155 136 143L144 136L161 144Q154 165 130 174C116 179 105 170 108 159Z\" fill=\"url(#sweater)\"/>\n    <path d=\"M116 167Q134 163 148 149\" stroke=\"#6d5046\" stroke-width=\"1.6\"/>\n    <g class=\"palm\">\n      <path d=\"M145 146C140 138 131 131 130 124C129 120 133 118 136 121L141 126L138 111C137 105 144 104 145 109L148 119L148 105C148 99 155 99 155 105L155 118L159 107C161 102 167 104 166 110L162 122L167 116C171 112 176 116 173 121L167 133Q165 139 158 146Z\" fill=\"url(#skin)\"/>\n      <path d=\"M141 126Q148 126 151 134M151 123Q157 121 161 124\" stroke=\"#cf9172\" stroke-width=\"1.45\"/>\n      <path d=\"M138 147L142 139Q154 140 163 147L159 155Q145 153 138 147Z\" fill=\"#44322d\"/>\n      <path d=\"M145 143L143 147M150 145L148 149M155 147L153 151\" stroke=\"#886359\" stroke-width=\"1.3\"/>\n    </g>\n  </g>\n  <path d=\"M161 91Q170 92 175 100M166 82Q177 84 182 94\" stroke=\"#ffddae\" stroke-width=\"3\"/>\n</g>\n<g class=\"pose chin\" stroke=\"#311d16\" stroke-width=\"2.1\">\n  <path d=\"M103 174C95 169 96 161 102 155L119 153Q132 163 122 172Q115 178 103 174Z\" fill=\"url(#sweater)\"/>\n  <path d=\"M104 159C98 157 93 152 96 147Q98 144 102 146L110 149L108 139Q108 133 113 135C116 136 117 143 118 146Q125 147 124 154C123 160 112 164 104 159Z\" fill=\"url(#skin)\"/>\n  <path d=\"M102 149Q107 149 107 154M113 147L117 146\" stroke=\"#d58e6e\" stroke-width=\"1.5\"/>\n</g>\n<g class=\"pose thought\">\n  <g fill=\"#f0f2ff\" stroke=\"#777ba5\" stroke-width=\"1.1\">\n    <circle cx=\"158\" cy=\"65\" r=\"3\"/><circle cx=\"166\" cy=\"56\" r=\"4.8\"/>\n    <path d=\"M145 41C134 40 132 25 142 21C141 13 149 8 156 10C162 2 178 6 179 15C190 15 194 28 187 34Q186 43 176 43H152Q148 43 145 41Z\"/>\n  </g>\n  <g fill=\"#454064\"><circle cx=\"150\" cy=\"27\" r=\"3.2\"/><circle cx=\"162\" cy=\"27\" r=\"3.2\"/><circle cx=\"174\" cy=\"27\" r=\"3.2\"/></g>\n</g>\n<g class=\"pose unsure\">\n  <path d=\"M149 27C150 12 177 10 177 28C177 40 162 39 162 50\" stroke=\"#65422d\" stroke-width=\"11\"/>\n  <path d=\"M149 27C150 12 177 10 177 28C177 40 162 39 162 50\" stroke=\"#ffdc95\" stroke-width=\"7\"/>\n  <circle cx=\"162\" cy=\"61\" r=\"4.7\" fill=\"#ffdf9d\" stroke=\"#724629\" stroke-width=\"1.6\"/>\n</g>\n<g class=\"pose hug\">\n  <g fill=\"url(#sweater)\" stroke=\"#2c1a17\" stroke-width=\"2\">\n    <path d=\"M52 158C48 174 63 182 88 169L76 151L62 154Z\"/><path d=\"M129 158C135 174 120 182 96 169L108 151L122 154Z\"/>\n  </g>\n  <g class=\"gift\"><use href=\"#bigHeart\" transform=\"translate(92 162) scale(1.13)\"/></g>\n  <g stroke=\"#563127\" stroke-width=\"1.8\" fill=\"url(#skin)\">\n    <path d=\"M59 159C56 153 63 147 69 147L79 151Q84 154 79 159C76 166 67 168 59 159Z\"/>\n    <path d=\"M125 159C128 153 121 147 115 147L105 151Q100 154 105 159C108 166 117 168 125 159Z\"/>\n  </g>\n  <path d=\"M76 151L73 155M72 150L69 154M108 151L111 155M112 150L115 154\" stroke=\"#bf7963\" stroke-width=\"1.15\"/>\n</g>\n<g class=\"pose hearts\">\n  <use href=\"#bigHeart\" transform=\"translate(152 96) rotate(21) scale(.8)\"/>\n  <use href=\"#bigHeart\" transform=\"translate(170 73) rotate(15) scale(.49)\"/>\n  <use href=\"#bigHeart\" transform=\"translate(25 66) rotate(-18) scale(.6)\"/>\n</g>\n<g class=\"pose twinkles\">\n  <use href=\"#glint\" transform=\"translate(14 77) rotate(-8) scale(1.2)\"/>\n  <use href=\"#glint\" transform=\"translate(30 56) scale(.66)\"/>\n  <use href=\"#glint\" transform=\"translate(162 48) rotate(15) scale(1.27)\"/>\n  <use href=\"#glint\" transform=\"translate(174 66) scale(.65)\"/>\n</g>\n</svg>\n</button>\n</section>\n";
// Keep the offline reader and the model's candidate list identical.
function makeSearch(rows) {
  const byId=Object.fromEntries(rows.map(c=>[c.id,c]));
  const norm=s=>s.normalize('NFKC').toLowerCase()
    .replace(/π/g,'pi').replace(/0[.·]5/g,'05').replace(/白[色塑料水]*桶/g,'白桶')
    .replace(/地盘/g,'底盘')
    .replace(/蔽障/g,'避障').replace(/诺一[疼腾]/g,'诺亦腾')
    .replace(/[^\p{L}\p{N}]/gu,'');
  const features=s=>{
    const seq=new Set();
    for(const segment of norm(s).match(/[\u3400-\u9fff]+|[a-z\d]+/g)||[]){
      if(/^[a-z\d]/.test(segment)){seq.add(segment); continue}
      for(let i=0;i<segment.length;i++){
        if(!'的了下做里我你他在问请个这那就么于怎不什过有是吗呢为可以能看讲说一'.includes(segment[i]))seq.add(segment[i]);
        if(i)seq.add(segment.slice(i-1,i+1));
      }
    }
    return seq;
  };
  const counts=new Map();
  const index=rows.map(c=>{
    const keys=[c.title.split(' · ').at(-1),...c.tags.split(/\s+/)].map(norm).filter(t=>t.length>=2);
    const main=features(c.questions.join(' ')+' '+c.tags+' '+c.title);
    const extra=features(c.answer);
    for(const key of new Set([...main,...extra]))counts.set(key,(counts.get(key)||0)+1);
    return {id:c.id,main,extra,keys,exact:c.questions.map(norm)};
  });
  const boosts=[
    [/^(都有啥项目|都有什么项目|做过哪些项目)|做过哪些机器人项目/,'tour'],
    [/公司叫|哪里工作|工作单位|哪家(公司|企业)/,'intro'],
    [/^(你|你们)?(用什么|拿什么|如何|怎么)做slam|导航相关|讲讲导航/,'stack'],
    [/弯道|弯前|拐弯|控速|直道/,'drive'],[/特斯拉.*(皮卡|实验|仿真)|皮卡.*仿真/,'carla'],
    [/足球.*(误差|对齐|方向)|踢球.*(误差|对齐|方向)/,'kick'],[/vla.*vln/,'mobile'],
    [/^(你|陈桐)?(都)?做过(哪些|什么)项目|先.*(几个|哪些)项目/,'tour'],[/激光.*相机|点云.*区别|点云.*比较/,'scan'],
    [/^(介绍一下|讲讲|聊聊|想看|看看)?(你|你们|陈桐)?(做过|做|的|有哪些|有什么|有|都做过|参与过|代表性的|主要的|介绍|几个|个人|机器人)*(项目|作品)(有哪些|是什么|介绍|吧|吗|概览|经历|经验|有几个)?$/,'tour'],
    [/白桶|找桶|停车净距|停车间距|vln(?!.*vla)/,'vln'],[/vln.*vla|车臂|底盘.*机械臂|机器狗.*(臂|抓)|导航.*抓取/,'mobile'],
    [/纸杯|抓杯|奶茶|sr5|手眼标定/,'arm'],[/夹爪.*提前|186帧/,'vla'],[/高度.*偏|四米|4443/,'loc'],
    [/换板|移植|迁移.*板|bm1688|orin/,'port'],[/抓包|没.*点云|收不到|网口|空点云/,'packet'],
    [/谁.*负责|自己的贡献|亲手|亲自|哪些.*(实车|真机)|真机.*有哪些|哪些.*现场|你做过什么|你.*具体做/,'role'],
    [/^(你|陈桐)?(的)?(技术栈|导航|slam|580|履带车|导航系统|履带机器人|导航项目)$|介绍.*导航项目/,'stack'],
    [/空地|争门|多车|多机|机器人协同|机器狗.*配合/,'fleet'],[/床|手机.*点云|视觉点云|colmap/,'scan'],
    [/^(机器人)?乐队$|乐队.*(负责|介绍|做了|是谁)|弹吉他|灵巧手项目/,'band'],
    [/^(宇树)?g1$|^动捕$|^动作捕捉$|诺亦腾/,'capture'],[/强化学习.*(模仿学习|行为克隆)|行为克隆/,'imitation'],
    [/^vla$|openpi|pi05/,'pi'],[/^(特斯拉|tesla)$/,'tesla'],[/^双臂/,'dual'],[/^无人机/,'uav'],
    [/羽龙|羽毛球/,'yulong'],[/踢球|足球/,'football'],[/学会交流|学术交流/,'academic'],
    [/^(导航|履带车)?(怎么|如何)?避障$|小旗/,'flag'],[/鸟瞰|bev/,'bev'],[/触觉/,'touch'],[/力反馈/,'force'],
    [/^灵巧手$|^机器人乐队/,'band'],[/动作重定向|西湖机器人/,'retarget'],[/^(陈桐|关于我|个人简介|自我介绍|介绍陈桐|他是谁|陈桐是谁)$/,'intro']
  ];
  const order=(question,context='')=>{
    const s=norm(question), query=Array.from(features(s));
    const stats=index.map(({id,main,extra,keys,exact})=>{
      let score=0,strong=false;
      for(const term of query){
        const inMain=main.has(term);
        if(!inMain&&!extra.has(term))continue;
        const idf=Math.log((rows.length+1)/counts.get(term));
        const atomic=term.length===1;
        if(!atomic && (inMain||idf>2.5))strong=true;
        score+=(idf+.3)*(inMain?1:.35)*(atomic?.21:1);
      }
      for(const k of keys)if(s.includes(k)){
        score+=2+Math.min(k.length,6)*.9;
        strong=true;
      }
      for(const [test,k] of boosts)if(k===id&&test.test(s)){score+=12;strong=true}
      if(exact.includes(s)){score+=120;strong=true}
      if(context && byId[context]?.url && byId[id]?.url && byId[context].url.split('#')[0]===byId[id].url.split('#')[0])score+=.65;
      return {id,score,strong,exact:exact.includes(s)};
    });
    return stats.sort((a,b)=>b.score-a.score);
  };
  return {byId,order,norm};
}

// The same reviewed records drive free text, the in-panel index, and suggested follow-ups.
function makeHandbook(byId, norm) {
  const groups={
    '认识陈桐':'intro role count titles collab tour allWork planet',
    '岗位与技术':'',
    '导航与移动操作':'stack hit vln port packet flag scan sim drive bev predict fusion fleet mission uav carla mobile',
    '机械臂与视觉抓取':'arm dual act force',
    '人形机器人与灵巧手':'band piano glove dex touch cost football kick capture retarget imitation ppo transfer',
    '本地模型与具身智能':'pi vla aiLab modelWork vlmTraining personalModel selfModel pcGpu pcMemory myTraining addKnowledge',
    '十个协作案例':'',
    '行业阅读与手记':'academic tesla yulong unitree agibot figure ki notes loc readingCount',
    '实验与方向索引':'experiments directions'
  };
  const groupOf={};
  for(const [section,keys] of Object.entries(groups))for(const key of keys.split(' '))if(key)groupOf[key]=section;
  const normalize=s=>norm(s.toLowerCase().replace(/g.p.u\./gi,'gpu').replace(/博士生/g,'博士')
     .replace(/陈同|陈铜|陈彤/g,'陈桐').replace(/拉茶|奶茶机(?!器)/g,'奶茶机器人')
     .replace(/有啥|有些什么/g,'有哪些').replace(/强项|拿手/g,'擅长').replace(/供职/g,'就职')
     .replace(/从业经历|从业经验/g,'工作经历').replace(/哪家企业/g,'哪家公司')
     .replace(/自己负责|本人负责/g,'负责').replace(/學歷/g,'学历').replace(/学历背景/g,'学历')
     .replace(/毕业于哪个学校|毕业于什么学校|哪个学校毕业|哪毕业/g,'毕业院校'));
  const grams=s=>{
    const a=new Set();
    for(const part of s.match(/[a-z][a-z0-9]*|\d+|[\u3400-\u9fff]+/g)||[]){
      if(/^[a-z0-9]/.test(part)){a.add(part);continue}
      for(let i=1;i<part.length;i++)a.add(part.slice(i-1,i+1));
    }
    return a;
  };
  const exact=new Map(), freq=new Map(), main=[], all=[];
  const topics={};
  for(const c of Object.values(byId)){
    const section=c.section||groupOf[c.id]||(c.kind==='chapter'?'认识陈桐':'实验与方向索引');
    const terms=(c.tags||'').split(/\s+/).map(normalize).filter(x=>x.length>=2);
    const name=c.kind==='kb'?c.title:c.title.replace(/^(项目|实验|实验记录|项目库|本机项目) · /,'');
    const qs=c.questions.map(normalize);
    for(const q of qs)if(!exact.has(q))exact.set(q,c);
    const content=normalize(c.answer);
    const fields=[normalize(name),...terms,...qs], tokens=new Set(fields.flatMap(t=>[...grams(t)]));
    const r={c,terms,qs,section,name,fields,tokens,content};
    all.push(r);(topics[section]??=[]).push(r);
    if(c.kind==='kb'){
      main.push(r);
      for(const t of tokens)freq.set(t,1+(freq.get(t)||0));
    }
  }
  function search(text){
    const q=normalize(text);
    if(!q)return [];
    const parts=grams(q), hits=[];
    for(const r of all){
      const {fields,tokens,content}=r;
      let score=fields.some(f=>f===q)?160:0;
      if(fields.some(f=>f.includes(q)))score+=60;
      if(content.includes(q))score+=16;
      for(const word of parts)if(tokens.has(word))score+=3;
      if(score>=Math.min(9,Math.max(3,parts.size*1.35)))hits.push({...r,score});
    }
    return hits.sort((a,b)=>b.score-a.score);
  }
  return {groups:Object.keys(topics),topics,search};
}

// Reference browser inside the same dialog. No network requests until a question is selected.
function installLibrary(book) {
  const button=$('.libraryButton');
  const art={
    person:'M15.8 7a3.8 3.8 0 1 1-7.6 0 3.8 3.8 0 1 1 7.6 0M5 20v-1a7 6 0 0 1 14 0v1Z',
    work:'M4 7h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1M9 7V4h6v3M3 12q9 4 18 0M12 13v3',
    face:'M5 6h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2M12 6V3M8 12v1m8-1v1M9.5 16q2.5 1.5 5 0',
    grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    papers:'M4 4h12v14H4zM7 8h6M7 12h4M8 21h12V8',
    back:'m15 5-7 7 7 7',more:'m9 5 7 7-7 7',cancel:'m6 6 12 12M6 18 18 6',
    lens:'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0M15 15l6 6'
  };
  const glyph=k=>art[k]?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+art[k]+'"/></svg>':icon(k);
  button.innerHTML=glyph('book')+'<span>知识库</span>';
  const tabs=['person','work','route','grip','face','pulse','papers','book','grid'];
  let shelf,section='',find,scroll=0,term='';
  const create=(tag,cls,txt)=>{const elem=document.createElement(tag);elem.className=cls;if(txt)elem.textContent=txt;return elem};
  const stop=(focus=true,forget=false)=>{
    if(shelf){
      scroll=shelf.querySelector('.kbList').scrollTop;
      shelf.remove();shelf=null;widget.classList.remove('readingIndex');
      for(const e of panel.children)e.inert=false;
      face.disabled=panel.hidden;
      button.setAttribute('aria-expanded','false');
      if(focus)button.focus({preventScroll:true});
    }
    if(forget){section='';term='';scroll=0}
  };
  function open(){
    if(shelf||busy)return;
    for(const e of panel.children)e.inert=true;
    face.disabled=true;
    widget.classList.add('readingIndex');
    shelf=create('section','kbSheet');shelf.setAttribute('aria-label','个人知识库');
    shelf.innerHTML='<div class="kbHead"><button class="kbBack" type="button">'+glyph('back')+'</button><strong>个人知识库</strong><button type="button" class="kbClose" aria-label="关闭知识库，回到问答">'+glyph('cancel')+'</button></div>'+
      '<label class="kbBox">'+glyph('lens')+'<input class="kbFind" type="search" maxlength="100" autocomplete="off" spellcheck="false" placeholder="搜索经历、项目或技术" aria-label="搜索个人知识库"></label>'+
      '<div class="kbSummary" aria-live="polite"></div><div class="kbList"></div>';
    panel.append(shelf);
    button.setAttribute('aria-expanded','true');
    const list=$('.kbList'),back=$('.kbBack'),sub=$('.kbSummary');
    find=$('.kbFind');find.value=term;
    const render=()=>{
      list.replaceChildren();
      const searching=!!term.trim(),showCategories=!section&&!searching;
      const rows=searching?book.search(term):section?book.topics[section]:[];
      const total=Object.values(book.topics).reduce((sum,r)=>sum+r.length,0);
      back.setAttribute('aria-label',searching?'清空搜索':section?'返回知识目录':'返回小桐对话');
      $('.kbHead strong').textContent=showCategories?'个人知识库':searching?'搜索知识库':section;
      sub.textContent=showCategories?book.groups.length+' 个主题 · '+total+' 条资料':searching?'找到 '+rows.length+' 条资料':rows.length+' 条资料 · 选择问题查看回答';
      if(showCategories){
        book.groups.forEach((name,i)=>{
          const b=create('button','kbGroup');b.type='button';
          b.innerHTML='<i>'+glyph(tabs[i])+'</i><span></span><small></small>'+glyph('more');
          b.querySelector('span').textContent=name;
          b.querySelector('small').textContent=book.topics[name].length;
          b.onclick=()=>{section=name;render();list.firstElementChild?.focus({preventScroll:true})};
          list.append(b);
        });
      }else for(const {c,name,section:group} of rows){
        const b=create('button','kbItem');b.type='button';b.dataset.card=c.id;
        const detail=create('span','');
        detail.append(create('small','',searching?group+' · '+name:name),create('span','',c.questions[0]));
        b.innerHTML=glyph('arrow');b.prepend(detail);
        b.onclick=()=>{stop(false);ask(c.questions[0],c.id)};
        list.append(b);
      }
      if(!list.children.length)list.append(create('p','kbEmpty','没有找到匹配的资料。试试“博士”“导航”或“抓杯”。'));
      list.scrollTop=0;
    };
    back.onclick=()=>{
      if(term){term='';find.value='';render();find.focus({preventScroll:true})}
      else if(section){section='';render();list.firstElementChild?.focus({preventScroll:true})}
      else stop();
    };
    $('.kbClose').onclick=()=>stop();
    find.oninput=()=>{term=find.value;render()};
    find.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Enter'&&term.trim()){e.preventDefault();list.querySelector('.kbItem')?.click()}
      if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('button')?.focus()}
    };
    shelf.onkeydown=e=>{
      if(e.isComposing)return;
      if(e.key==='Escape'){e.preventDefault();e.stopPropagation();back.click()}
      if(e.key==='Tab'){
        const last=list.querySelector('button:last-child')||find;
        if(e.shiftKey&&root.activeElement===back){e.preventDefault();last.focus()}
        if(!e.shiftKey&&root.activeElement===last){e.preventDefault();back.focus()}
      }
    };
    render();list.scrollTop=scroll;
    if(matchMedia('(pointer:fine)').matches&&innerHeight>530)find.focus({preventScroll:true});
    else back.focus({preventScroll:true});
  }
  button.onclick=open;
  return {open,stop};
}

// Only the assistant's local copy of the vector portrait is animated.
// Eyelid curves clip the moving pupils. The lip outline also clips teeth and tongue.
function animatePortrait(widget,face,reduce){
  const find=selector=>face.querySelector(selector);
  const eyes=['left','right'].map((side,i)=>({
    gate:find('#'+side+'Gate'),lid:find('#'+side+'Lid'),iris:find('#'+side+'Iris'),
    brow:find('#brows path:nth-child('+(i+1)+')'),
    ax:i?104.4:48,ay:i?104.5:105.6,bx:i?135.4:79,by:i?104:104.5,
    mx:i?117:65,upper:i?91:92.2,lower:i?116.8:117.3,cx:i?117.9:65.9,cy:i?104.25:105.1
  }));
  const mouth=find('#mouth'),clip=find('#lipGate'),teeth=find('#teeth'),tongue=find('#tongue');
  const chin=mouth.nextElementSibling,rouge=find('#rouge'),toggle=document.getElementById('eyeToggle');
  const limit=x=>Math.max(0,Math.min(1,x));
  const ease=x=>.5-.5*Math.cos(Math.PI*limit(x));
  const ramp=(t,a,b)=>ease((t-a)/(b-a));
  const arc=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
  const round=x=>Math.round(x*100)/100;
  const set=(el,k,v)=>{if(el.getAttribute(k)!==String(v))el.setAttribute(k,v)};
  let state='idle',since=0,duration=0,blinkAt=-Infinity,frame=0,resetTimer,blinkTimer;
  let px=0,py=0,x=0,y=0,last=0,pointer=null,blinkCount=0;
  const request=()=>{if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)};
  function drawEye(e,side,closed,cheer,wide,brow,angle,gazeX,gazeY){
    const fold=108.5-16*cheer-side*.7;
    const u=round((e.upper-5*wide)*(1-closed)+fold*closed);
    const l=round((e.lower+5*wide)*(1-closed)+fold*closed);
    const top='M'+e.ax+' '+e.ay+'Q'+e.mx+' '+u+' '+e.bx+' '+e.by;
    set(e.gate,'d',top+'Q'+e.mx+' '+l+' '+e.ax+' '+e.ay+'Z');
    set(e.lid,'d',top);
    set(e.lid,'stroke-width',round(2.16+1.76*closed));
    set(e.brow,'transform','translate(0 '+round(brow)+') rotate('+round(angle)+' '+e.cx+' 88)');
    set(e.iris,'transform','translate('+round(e.cx+gazeX)+' '+round(e.cy+gazeY)+')');
  }
  function drawMouth(smile,opening,roundness,blush){
    const w=15.2+2*smile-9.1*roundness;
    const h=opening*12.7;
    const corner=134.7-1.25*smile+2.5*roundness;
    const top=138.4+2.6*smile-6.5*roundness;
    const low=top+h+roundness*10;
    const left=round(92-w),right=round(92+w);
    const stroke='M'+left+' '+round(corner)+'C'+round(92-w*.63)+' '+round(top)+' '+round(92+w*.6)+' '+round(top)+' '+right+' '+round(corner-1.1+roundness);
    const shape=stroke+'C'+round(92+w*.77)+' '+round(low)+' '+round(92-w*.77)+' '+round(low)+' '+left+' '+round(corner)+'Z';
    set(mouth,'d',h>.35||roundness>.05?shape:stroke);
    set(mouth,'stroke-width',round(1.8+.6*smile));
    set(clip,'d',shape);
    set(teeth,'opacity',round(limit((opening-.36)*4)*(1-roundness)));
    set(teeth,'d','M71 129H113V'+round(corner-2)+'Q92 '+round(top+6)+' 71 '+round(corner-2)+'Z');
    set(tongue,'opacity',round(1-roundness));
    set(tongue,'cy',round(.25*corner+.75*low+1.7));
    set(chin,'opacity',round(limit(1-h*.23-roundness*2)));
    set(rouge,'opacity',round(blush));
  }
  function draw(now){
    frame=0;
    if(document.hidden)return;
    const still=reduce.matches;
    if(pointer){
      const r=face.getBoundingClientRect();
      const dx=pointer.clientX-r.left-r.width/2,dy=pointer.clientY-r.top-r.height*.58;
      const rr=Math.hypot(dx,dy,86);
      px=5.7*dx/rr;py=3.1*dy/rr;pointer=null;
    }
    const a=still||!last?1:1-Math.exp(-Math.min(60,now-last)/48);
    last=now;
    x+=(px-x)*a;y+=(py-y)*a;
    const t=still?540:Math.max(0,now-since);
    const k=still?1:ramp(t,0,135)*(duration?1-ramp(t,duration-240,duration):1);
    const blink=still?0:arc(now-blinkAt,0,72,101,205);
    let smile=0,open=0,o=0,glow=0,wide=0,lift=0,tilt=0,brow=0,grin=0,wink=0,gx=x,gy=y;
    switch(state){
      case 'hello':
        smile=k;open=k*(.62+.27*arc(t,210,480,820,1250));glow=k;
        lift=-3.2*k;wink=k*arc(t,210,360,840,1100);wide=.42*k;
        break;
      case 'typing':
        wide=.74*k;lift=-4.4*k;brow=1.4*k;smile=.2*k;
        gx=x*(1-k)+k*(widget.classList.contains('talk')?3:0);gy=y*(1-k)+3.35*k;
        break;
      case 'reading':
        gx=x*(1-k)+k*(5.1*Math.cos(t*.0035));
        gy=y*(1-k)-k*3.2;wide=.18*k;lift=-1.8*k;tilt=10*k;brow=-1.7*k;
        o=.72*k;smile=-.48*k;
        break;
      case 'reply': {
        const speaking=1-ramp(t,770,1080);
        grin=k*arc(t,810,1000,1540,1770);
        smile=.88*k;glow=.85*k;lift=-2.7*k;
        open=k*(speaking*(.19+.63*Math.pow(Math.sin(.0135*t),2))+.65*grin);
        break;
      }
      case 'puzzled':
        gx=x*(1-k)-4.6*k;gy=y*(1-k)-1.9*k;wide=.93*k;
        lift=-4.8*k;brow=3.4*k;tilt=-9*k;o=k;
        break;
      case 'love':
        grin=k*arc(t,70,210,1470,1740);smile=k;open=.82*k;glow=k;lift=-3.1*k;
        break;
      case 'stars':
        gx=x*(1-k);gy=y*(1-k);lift=-6.5*k;wide=1.48*k;
        glow=k;smile=.85*k;open=.97*k;
        break;
      case 'joy':
        grin=k*arc(t,40,200,1280,1550);smile=k;glow=k;lift=-2*k;
        open=k*(.77+.23*Math.sin(.014*t));
        break;
    }
    drawEye(eyes[0],0,Math.max(blink,wink,grin),Math.max(grin,wink),wide,lift+brow,tilt,gx,gy);
    drawEye(eyes[1],1,Math.max(blink,grin),grin,wide,lift-brow,-tilt,gx,gy);
    drawMouth(smile,open,o,glow);
    if(!still&&(now-blinkAt<=210||Math.hypot(px-x,py-y)>.015||
        (state!=='idle'&&(duration>0||t<210||state==='reading'))))request();
    else last=0;
  }
  function blinkLater(){
    clearTimeout(blinkTimer);
    if(document.hidden||reduce.matches)return;
    blinkTimer=setTimeout(()=>{
      if(state==='idle'&&widget.classList.contains('open')&&!widget.classList.contains('talk')&&++blinkCount%3===2)
        play('joy',1720);
      else if(state==='idle'||state==='typing'||state==='reading'){blinkAt=performance.now();request()}
      blinkLater();
    },3500+Math.random()*1800);
  }
  function play(name,ms=0){
    clearTimeout(resetTimer);
    if(state===name&&name==='typing')return;
    if(name===state&&ms&&!reduce.matches){
      // A slow hover can finish the greeting before the visitor opens the panel.
      for(const anim of face.getAnimations({subtree:true})){
        if(anim.animationName&&anim.effect.getTiming().iterations!==Infinity)anim.currentTime=0;
      }
    }
    state=name;since=performance.now();duration=ms;blinkAt=-Infinity;
    widget.dataset.mood=state;
    if(ms)resetTimer=setTimeout(()=>play('idle'),ms);
    request();
  }
  function center(){
    pointer=null;px=py=0;request();
  }
  window.addEventListener('pointermove',e=>{
    if(document.hidden||reduce.matches||e.pointerType==='touch'||toggle?.getAttribute('aria-pressed')==='false')return;
    pointer=e;request();
  },{passive:true});
  toggle?.addEventListener('click',center);
  document.documentElement.addEventListener('pointerleave',center);
  function refresh(){
    blinkAt=-Infinity;last=0;
    if(frame)cancelAnimationFrame(frame);
    frame=0;
    center();blinkLater();
  }
  reduce.addEventListener('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  refresh();
  return play;
}

// One portrait and one chat per page. Never send messages off this computer.
if(window.top!==window.self||document.querySelector('walle-assistant'))return;
const base=new URL('../',document.currentScript.src);
const host=document.createElement('walle-assistant');
const root=host.attachShadow({mode:'open'});
root.innerHTML=markup;
const rule=document.createElement('style');
rule.textContent='body:has(dialog[open],:fullscreen,.sc-expand,.bv-expanded,header.expanded,.n-open,#menu[aria-expanded="true"]) > walle-assistant{visibility:hidden!important}';
document.head.append(rule);
document.body.append(host);
const $=sel=>root.querySelector(sel);
const widget=$('.widget'),panel=$('#chat'),launcher=$('.launch'),messageBox=$('.messages'),input=$('input'),send=$('.send');
const face=$('.face'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
const {byId,order,norm}=makeSearch(cards);
const page=location.pathname.split('/').pop().split('.')[0];
host.toggleAttribute('planet',page==='planet');
const icons={
  route:'M4 18a2 2 0 1 0 4 0 2 2 0 0 0-4 0M8 18h8a3 3 0 1 0 0-6H8a3 3 0 1 1 0-6h8 M16 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0',
  music:'M9 17V6l11-2v11M9 9l11-2M9 17.5a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 15.5a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0',
  grip:'M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4M8 9.5l4-2.4 4 2.4v5l-4 2.4-4-2.4zM8 9.5l4 2.4 4-2.4M12 12v4.8',
  book:'M12 6Q8 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1v14',
  link:'M6 18 18 6M7 6h11v11',arrow:'M5 12h14m-6-6 6 6-6 6',
  bios:'M9 4h6M12 4v3M6 7h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2M9 12v2m6-2v2M4 12H2m20 0h-2',
  pulse:'M2 12h5l3-8 4 16 3-8h5'
};
const icon=key=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[key]+'"/></svg>';

// Public edition. Questions are matched entirely within the open browser tab.
const handbook=makeHandbook(byId,norm);
const topics={navigation:['vln','stack','port'],band:['band','dex','glove'],football:['football','kick','imitation'],mocap:['capture','g1Policy','g1Bench'],dual:['dual','vla','vlaWork'],academic:['yulong','tesla','ki'],projects:['tour','collab','realWork'],notes:['arm','loc','vla'],about:['education','role','pcGpu'],arm:['arm','srProof','srRole'],loc:['loc','case01','stack'],vla:['vla','case03','act'],force:['force','case04','touch']};
const suggestions=topics[page]||['tour','education','vln'];
const short=Object.fromEntries(cards.map(c=>[c.id,c.title]));
const next={intro:['education','role'],education:['strengths','realWork'],role:['srRole','teamWork'],tour:['vln','arm'],stack:['vln','port'],vln:['navStop','stack'],arm:['srProof','srRole'],srRole:['srProof','srGrip'],srHardware:['srRole','srProof'],srProof:['srGrip','srVision'],band:['dex','glove'],kick:['imitation','g1Path'],g1Path:['g1Bench','retarget'],dual:['vla','mobile'],pcGpu:['selfModel','vlmScore'],collab:['case01','case03'],selfModel:['pcGpu','tour']};
for(const c of cards){if(!next[c.id])next[c.id]=cards.filter(v=>v.id!==c.id&&v.section===c.section).slice(0,2).map(v=>v.id)}
async function compose(text,id){return {id,message:byId[id].answer,mode:'verified'}}
async function reply(text){
 const s=norm(text);
 if(/电话|联系方式|手机号|家庭住址|身份证|工资|银行卡|私人|密码|邮箱|微信|工作单位|哪家公司|导师|证件/.test(s))return {message:unavailable};
 if(/^(你好|hello|嗨|小桐|你是谁|hi|你好小桐|小桐你好)$/.test(s))return {message:'你好，我是小桐。可以问我陈桐的项目、技术手记和学习经历，也可以在知识库里选一个问题。'};
 if(/^(谢谢|多谢|感谢|谢谢小桐)$/.test(s))return {message:'很高兴帮到你。还想了解哪一段项目经历？'};
 if(/知识库.*(多少|几条)/.test(s))return {message:'这里有 '+cards.length+' 条精选资料，分为 '+handbook.groups.length+' 个主题。可以在知识库里搜索关键词。'};
 if(/^(那|他|你|陈桐|那你|那他)?(具体|主要)?(做了什么|负责什么|工作内容是什么|负责哪部分)(呢|的)?$/.test(s))return compose(text,/^sr|^arm/.test(current)?'srRole':current==='band'?'band':'role');
 if(/^(那|实际)?(效果怎么样|成功率|抓取成功率|结果呢|成功率多少)(呢|吗)?$/.test(s)&&/^sr|^arm/.test(current))return compose(text,'srProof');
 const ranked=order(text,current),top=ranked[0];
 if(top?.exact)return compose(text,top.id);
 for(const [rule,id] of [
  [/学历|博士|毕业|学位|本科|学校|哪个大学|专业是什么/,'education'],[/显卡|gpu|显存|5070/,'pcGpu'],
  [/小桐.*(训练|问答|回答|模型)|个人大模型|本地大模型|怎么训练你|你是什么模型/,'selfModel'],
  [/项目.*(多少|几个|有哪些)|多少.*项目|几个项目|项目库|作品集|介绍.*项目|做过哪些项目/,'tour'],[/codex|协作案例/,'collab'],
  [/抓取成功|抓杯成功|27次|九点|抓取效果/,'srProof'],[/技术栈|编程语言/,'techStack'],[/真机|实车经历/,'realWork'],[/自我介绍|介绍.*陈桐|个人简介/,'intro'],
  [/乐队|钢琴|灵巧手弹/,'band'],[/识别.*精度|map50|yolo/,'srVision'],[/羽龙|羽毛球/,'yulong'],[/模型微调|vlm/,'vlmScore'],
  [/怎么抓|抓杯|纸杯|奶茶/,'arm'],[/夹爪.*(早|提前)|186帧/,'vla'],[/vla.*vln|vln.*vla/,'mobile'],[/导航|白桶|vln/,'vln']
 ])if(rule.test(s))return compose(text,id);
 if(top?.strong&&top.score>=7)return compose(text,top.id);
 return {message:unavailable}
}

function questionButton(id,group,first){
  const button=document.createElement('button');
  button.type='button';
  const q=byId[id].questions[0];
  button.innerHTML=(first?icon(first):'')+'<span></span>'+icon('arrow');
  button.querySelector('span').textContent=first?q:(short[id]||q);
  button.addEventListener('click',()=>ask(q,id));
  group.append(button);
}
suggestions.forEach((id,i)=>questionButton(id,$('.samples'),({band:'music',piano:'music',arm:'grip',vln:'route',yulong:'pulse',role:'bios',tour:'book'})[id]||['bios','route','pulse'][i]));
let current='',busy=false,turn=0,controller,dragTimer,expressionIndex=0;
const mood=animatePortrait(widget,face,reduce);
const library=installLibrary(handbook);
const reactions=['love','stars','joy','hello'];
face.addEventListener('click',()=>{
  if(!busy)mood(reactions[expressionIndex++%reactions.length],2120);
});
const flag=document.querySelector('body > a.planet-link');
// Save only the position. The tour has its own safe margins for camera controls.
const positionKey='walle.assistant.'+(page==='planet'?'planet':'site')+'.v1';
let position,drag,suppressClick=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function restore(){
  try{
    const p=JSON.parse(localStorage.getItem(positionKey));
    position=p&&typeof p.left==='boolean'&&Number.isFinite(p.ratio)?p:null;
  }catch{position=null}
  fit();
}
function place(left,y){
  position={left,ratio:clamp(y/innerHeight,0,1)};
  try{localStorage.setItem(positionKey,JSON.stringify(position))}catch{}
  fit();
}
function dock(){
  if(drag)return;
  host.style.removeProperty('top');
  host.toggleAttribute('left',!!position?.left);
  if(!panel.hidden)return;
  host.style.removeProperty('bottom');
  const b=flag?.getBoundingClientRect();
  const size=launcher.offsetHeight,rect=launcher.getBoundingClientRect();
  if(!position){
    if(b&&rect.right+9>b.left&&rect.left-9<b.right&&rect.top-9<b.bottom&&rect.bottom+9>b.top)
      host.style.bottom=Math.ceil(innerHeight-b.top+10)+'px';
    return;
  }
  const low=76,high=Math.max(low,innerHeight-size-(page==='planet'?103:14));
  let y=clamp(innerHeight*position.ratio-size/2,low,high);
  if(b&&rect.right+6>b.left&&rect.left-6<b.right&&y<b.bottom+9&&y+size>b.top-9){
    y=b.bottom+size+9<=high+size?b.bottom+9:Math.max(low,b.top-size-9);
  }
  host.style.top=y+'px';host.style.bottom='auto';
}
launcher.addEventListener('pointerdown',e=>{
  if(e.button||!e.isPrimary||drag)return;
  const r=host.getBoundingClientRect();
  suppressClick=false;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,r,moved:false};
  launcher.setPointerCapture(e.pointerId);
});
launcher.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y;
  if(!d.moved&&Math.hypot(dx,dy)<(e.pointerType==='touch'?8:5))return;
  d.moved=true;
  host.toggleAttribute('dragging',true);
  const x=clamp(d.r.x+dx,7,innerWidth-d.r.width-7),y=clamp(d.r.y+dy,68,innerHeight-d.r.height-7);
  host.style.transform='translate3d('+(x-d.r.x)+'px,'+(y-d.r.y)+'px,0)';
});
function release(e){
  if(!drag||e.pointerId!==drag.id)return;
  const moved=drag.moved;
  drag=null;
  if(moved){
    suppressClick=true;
    const from=host.getBoundingClientRect();
    host.removeAttribute('dragging');host.style.removeProperty('transform');
    place(from.x+from.width/2<innerWidth/2,from.y+from.height/2);
    const to=host.getBoundingClientRect();
    if(!reduce.matches)host.animate([{transform:'translate('+(from.x-to.x)+'px,'+(from.y-to.y)+'px)'},{transform:'none'}],
      {duration:245,easing:'cubic-bezier(.2,.9,.3,1)'});
  }
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])launcher.addEventListener(ev,release);
launcher.addEventListener('click',e=>{
  if(suppressClick&&e.detail){e.stopImmediatePropagation();e.preventDefault()}
  suppressClick=false;
},true);
launcher.addEventListener('keydown',e=>{
  if(drag||e.altKey||e.metaKey||e.ctrlKey)return;
  const r=host.getBoundingClientRect(),mid=r.y+r.height/2;
  if(e.key==='Home'){
    try{localStorage.removeItem(positionKey)}catch{}
    position=null;fit();
  }else if(['ArrowLeft','ArrowRight'].includes(e.key))place(e.key==='ArrowLeft',mid);
  else if(['ArrowUp','ArrowDown'].includes(e.key))place(r.x<innerWidth/2,mid+(e.key==='ArrowUp'?-40:40));
  else return;
  e.preventDefault();
});
window.addEventListener('pageshow',restore);
window.addEventListener('storage',e=>{if(e.key===positionKey)restore()});
function fit(){
  const vp=window.visualViewport,h=vp?.height||innerHeight;
  host.style.setProperty('--avail',h+'px');
  host.toggleAttribute('short',h<515);
  dock();
  if(!panel.hidden){
    host.style.bottom='calc(var(--base) + '+Math.max(0,innerHeight-h-(vp?.offsetTop||0))+'px)';
  }
}
if(flag)new MutationObserver(()=>{
  clearTimeout(dragTimer);
  dragTimer=setTimeout(()=>{
    // The planet's Web Animations snap changes its box without updating its style.
    const snaps=flag.getAnimations().filter(a=>a.playState==='running'&&Number.isFinite(a.effect?.getComputedTiming().endTime));
    if(snaps.length)Promise.allSettled(snaps.map(a=>a.finished)).then(fit);
    fit();
  },35);
}).observe(flag,{attributes:true,attributeFilter:['style']});
window.addEventListener('resize',fit);
window.visualViewport?.addEventListener('resize',fit);
window.visualViewport?.addEventListener('scroll',fit);
restore();
function show(){
  panel.hidden=false;launcher.hidden=true;face.disabled=false;
  launcher.setAttribute('aria-expanded','true');
  widget.classList.add('open');host.setAttribute('open','');
  if(!busy)mood('hello',2180);
  fit();
  if(matchMedia('(pointer:fine)').matches&&innerHeight>540)input.focus({preventScroll:true});
  else $('.close').focus({preventScroll:true});
  if(messageBox.lastChild)messageBox.scrollTop=messageBox.scrollHeight;
}
function hide(focus){
  library.stop(false);
  if(panel.hidden)return;
  panel.hidden=true;launcher.hidden=false;face.disabled=true;
  if(!busy)mood('idle');
  launcher.setAttribute('aria-expanded','false');
  widget.classList.remove('open');host.removeAttribute('open');
  fit();
  if(focus)launcher.focus({preventScroll:true});
}
launcher.addEventListener('click',show);
launcher.addEventListener('pointerenter',()=>{if(!busy)mood('hello',1400)});
$('.close').onclick=()=>hide(true);
document.addEventListener('pointerdown',e=>{if(!e.composedPath().includes(host))hide(false)},true);
root.addEventListener('keydown',e=>{
  e.stopPropagation();
  if(e.key==='Escape'){e.preventDefault();hide(true)}
});
for(const ev of ['keyup','keypress','wheel','click','pointerdown','pointerup'])root.addEventListener(ev,e=>e.stopPropagation());
function chatting(active){
  widget.classList.toggle('talk',active);
  $('.welcome').hidden=active;
  $('.clear').hidden=!active;
  messageBox.hidden=!active;
  $('.name span').textContent=active?'小桐':'项目助手';
}
function caption(text,mode){
  $('.caption span').textContent=text;
  if(mode)$('.caption').dataset.mode=mode;
  else delete $('.caption').dataset.mode;
}
function canSend(){send.disabled=busy||!input.value.trim()}
input.addEventListener('input',()=>{
  canSend();
  if(!busy)mood(input.value.trim()?'typing':'idle');
});
input.addEventListener('blur',()=>{
  if(!busy&&widget.dataset.mood==='typing')mood('idle');
});
$('form').addEventListener('submit',e=>{e.preventDefault();ask(input.value)});
$('.clear').onclick=()=>{
  library.stop(false,true);$('.libraryButton').disabled=false;
  turn++;controller?.abort();
  busy=false;current='';input.value='';canSend();
  messageBox.replaceChildren();chatting(false);
  caption('回答附出处 · 对话仅在本页保留');
  mood('hello',2180);
  if(innerHeight>540&&matchMedia('(pointer:fine)').matches)input.focus({preventScroll:true});
  else $('.close').focus({preventScroll:true});
};
const delay=t=>new Promise(done=>setTimeout(done,t));
const unavailable='这份项目资料里没有足够的依据。可以换个问法，或先看下面两个问题。';

function appendSource(box,c){
  if(c.url){
    const a=document.createElement('a');
    a.className='source';a.href=new URL(c.url,base).href;a.target='_top';
    a.innerHTML=icon('book')+'<span></span>'+icon('link');
    a.querySelector('span').textContent=c.title;
    a.setAttribute('aria-label','查看出处，'+c.title);
    a.addEventListener('click',()=>hide(false));box.append(a);
  }else{
    const details=document.createElement('details'),title=document.createElement('summary');
    title.textContent=c.title;
    const evidence=document.createElement('div');evidence.textContent=c.evidence;
    details.className='references';details.append(title,evidence);box.append(details);
  }
}

function row(cls,text=''){
  const el=document.createElement('div');el.className=cls;el.textContent=text;messageBox.append(el);return el;
}
async function ask(raw,chosen=null){
  const text=raw.trim();
  if(!text||busy)return;
  const ticket=++turn;
  busy=true;$('.libraryButton').disabled=true;input.value='';canSend();chatting(true);mood('reading');
  if(matchMedia('(pointer:coarse)').matches)input.blur();
  else input.focus({preventScroll:true});
  messageBox.querySelector('.more')?.remove();
  if(messageBox.children.length>=24){messageBox.firstChild.remove();messageBox.firstChild.remove()}
  const question=row('ask',text),wait=row('wait');
  wait.innerHTML='<i></i><i></i><i></i>正在翻阅项目资料';
  caption('只在这台设备上查找');
  messageBox.scrollTop=messageBox.scrollHeight;
  const loading=setTimeout(()=>{if(ticket===turn)wait.lastChild.nodeValue='正在查阅公开资料…'},1250);
  const [answer]=await Promise.all([(chosen?compose(text,chosen):reply(text,ticket)).catch(()=>({message:unavailable})),delay(reduce.matches?0:660)]);
  clearTimeout(loading);
  if(ticket!==turn)return;
  wait.remove();
  const box=row('response'),p=document.createElement('p');
  if(answer.id)box.dataset.source=answer.id;
  p.textContent=answer.message;box.append(p);
  const id=answer.id;
  if(id){
    current=id;
    const info=byId[id];
    appendSource(box,info);

  }
  const more=row('more');
  for(const k of (next[id]||suggestions.filter(s=>s!==id)).slice(0,2))questionButton(k,more);
  caption('公开资料检索 · 对话仅在本页保留',answer.mode);
  busy=false;$('.libraryButton').disabled=false;canSend();
  if(answer.message===unavailable)mood('puzzled',2460);
  else if(/^(谢谢你?|多谢|感谢|很棒|辛苦了)$/.test(norm(text)))mood('love',2120);
  else if(/^(小桐)?(你好呀?|您好|嗨|hi|hello)(小桐)?$/.test(norm(text)))mood('hello',2180);
  else mood('reply',2030);
  if(!panel.hidden){
    const top=question.getBoundingClientRect().top-messageBox.getBoundingClientRect().top+messageBox.scrollTop-14;
    messageBox.scrollTo({top:Math.max(0,top),behavior:reduce.matches?'instant':'smooth'});
  }
}
if(new URLSearchParams(location.search).get('assistant')==='1')show();
if(new URLSearchParams(location.search).get('knowledge')==='1'){if(panel.hidden)show();library.open()}

})();