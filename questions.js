// Linux 期末考试复习题库
// 原有题目来源：考试截图 1-32 题（id 1-32 = 作业1，id 33-77 = 作业2）
// 新增题目来源：桌面截图 作业1（src=1）/ 作业2（src=2），src 字段记录原题号
// 新增题目来源：桌面截图 作业2（第二批，src=2b-*，已去重并改正红叉错题）
// 新增题目来源：桌面截图 作业1（第二批，src=1b-*，已去重并改正红叉错题）
// type: single 单选 | multiple 多选 | judge 判断 | fill 填空 | short 简答
// 题干中的 {0}、{1}… 表示需要填写的空

const QUESTIONS = [
  {
    "id": 1,
    "type": "single",
    "stem": "Linux内核遵守的是下面哪一种许可条款？",
    "options": [
      "GDP",
      "GDK",
      "GNU",
      "GPL"
    ],
    "answer": "D",
    "explanation": "正确答案 D。Linux 内核采用 GPL（GNU 通用公共许可证）发布，GPL 要求分发时附带源代码。GNU 是自由软件项目/操作系统名称，GDP、GDK 都不是许可协议。",
    "exam": "exam1"
  },
  {
    "id": 2,
    "type": "single",
    "stem": "下面哪个选项不是Linux服务器可提供的服务。",
    "options": [
      "XShell",
      "SFTP",
      "Web",
      "SSH"
    ],
    "answer": "A",
    "explanation": "正确答案 A。XShell 是 Windows 下的 SSH 终端客户端软件，属于用户端工具；SSH（远程登录）、SFTP（文件传输）、Web（HTTP 服务）都可以由 Linux 服务器对外提供。",
    "exam": "exam1"
  },
  {
    "id": 3,
    "type": "single",
    "stem": "Linux操作系统自诞生至今，有数十万的程序开发人员参与到了它的开发与完善中，如今Linux已发展成为是一个成熟、稳定的操作系统。从以下选项中选出关于Linux特点描述完全正确的一项。",
    "options": [
      "多用户、多线程、多CPU",
      "多用户、多线程、单CPU",
      "单用户、单线程、多任务",
      "单用户、多线程、多CPU"
    ],
    "answer": "A",
    "explanation": "正确答案 A。Linux 是多用户、多任务、多线程并支持多 CPU（SMP）的操作系统。B 错在\"单 CPU\"，C、D 错在\"单用户\"。",
    "exam": "exam1"
  },
  {
    "id": 4,
    "type": "single",
    "stem": "根据文件路径来改变文件权限使用系统调用是（ ）。",
    "options": [
      "fchown",
      "chmod",
      "fchmod",
      "chown"
    ],
    "answer": "B",
    "explanation": "正确答案 B。chmod 按文件路径修改权限；fchmod 按已打开的文件描述符修改权限；chown 按路径修改所有者，fchown 按描述符修改所有者。题目问\"根据文件路径改变文件权限\"，选 chmod。",
    "exam": "exam1"
  },
  {
    "id": 5,
    "type": "single",
    "stem": "若一个文件的权限为rwxrw-r-x，问文件所有者、所属组用户和其他用户分别能否删除该文件。",
    "options": [
      "文件所有者、所属组用户可以，其他用户不能",
      "无法判断",
      "文件所有者和其他用户可以，文件所属组用户不能",
      "文件所有者可以，文件所属组用户、其他用户不能"
    ],
    "answer": "A",
    "explanation": "正确答案 A。rwxrw-r-x 表示所有者 rwx（有写权限）、所属组 rw-（有写权限）、其他 r-x（无写权限）。按题目以文件权限判断，只有所有者与所属组能删除，其他用户不能。注意：实际删除文件还取决于所在目录的写权限，本题按考试惯例以文件权限作答。",
    "exam": "exam1"
  },
  {
    "id": 6,
    "type": "single",
    "stem": "系统中有用户user1和user2，同属于users组。在user1用户目录下有一文件file1，它拥有644的权限，如果user2用户想修改user1用户目录下的file1文件，应拥有（ ）权限。",
    "options": [
      "744",
      "664",
      "746",
      "646"
    ],
    "answer": "B",
    "explanation": "正确答案 B。file1 原权限 644：所有者 rw-、组 r--、其他 r--。user2 与 user1 同属 users 组，对文件身份是\"所属组用户\"，要修改文件需组写权限，组权限改为 rw-，即 664。",
    "exam": "exam1"
  },
  {
    "id": 7,
    "type": "single",
    "stem": "在Linux中，下面哪一条命令可更改普通用户为超级用户（ ）。",
    "options": [
      "tar",
      "passwd",
      "super",
      "su"
    ],
    "answer": "D",
    "explanation": "正确答案 D。su 用于切换用户身份，普通用户执行 su 并输入 root 密码即可切换到超级用户；passwd 修改密码，tar 打包，super 不是命令。",
    "exam": "exam1"
  },
  {
    "id": 8,
    "type": "single",
    "stem": "假设当前有两个用户组group1、group2，有三名用户usr1、usr2、usr3，其中usr1、usr2属于用户组group1，usr3属于用户组group2。假设用户usr1使用\"touch file\"命令创建了一个文件file，并将该文件的权限设置为654。找出以下关于用户与文件的说法中错误的一项。",
    "options": [
      "usr1、usr3对文件file有读权限",
      "usr1、usr3对文件file有写权限",
      "usr2对文件file有执行权限",
      "usr1、usr2、usr3对文件file有读权限"
    ],
    "answer": "B",
    "explanation": "正确答案 B。654 = 所有者 rw-（usr1）、所属组 r-x（group1，含 usr2）、其他 r--（usr3）。usr3 属于其他用户，只有读权限没有写权限，所以 B 错误；A、C、D 的说法都正确。",
    "exam": "exam1"
  },
  {
    "id": 9,
    "type": "single",
    "stem": "一个文件的权限-rw-rw-r--，这个文件所有者的权限是（ ）。",
    "options": [
      "read-write-execute",
      "write",
      "read-only",
      "read-write"
    ],
    "answer": "D",
    "explanation": "正确答案 D。-rw-rw-r-- 三段依次为所有者 rw-、所属组 rw-、其他 r--，所有者的权限是 read-write。",
    "exam": "exam1"
  },
  {
    "id": 10,
    "type": "single",
    "stem": "利用（ ）命令，可以把一大堆的文件和目录打包成一个文件，这对于备份文件或将几个文件组合成为一个文件以便于网络传输时非常有用的。",
    "options": [
      "tar",
      "gzip",
      "cd",
      "ls"
    ],
    "answer": "A",
    "explanation": "正确答案 A。tar 用于把文件和目录打包成一个文件（如 tar -cvf）；gzip 压缩文件；cd 切换目录；ls 列出文件。",
    "exam": "exam1"
  },
  {
    "id": 11,
    "type": "single",
    "stem": "如果想列出当前目录以及子目录下所有扩展名为.txt的文件，那么可以使用的命令是（ ）。",
    "options": [
      "find -.txt",
      "find -name *.txt",
      "ls -d .txt",
      "ls *.txt"
    ],
    "answer": "B",
    "explanation": "正确答案 B。find 可递归查找子目录，-name 按文件名匹配，实际写法常为 find . -name \"*.txt\"（考试选项简化了写法）；ls 只列当前目录，不能递归。",
    "exam": "exam1"
  },
  {
    "id": 12,
    "type": "single",
    "stem": "下面各选项中关于用户切换命令su和sudo的说法，正确的是。",
    "options": [
      "su和sudo都用于切换用户身份，相比之下，sudo命令更加安全。",
      "使用su命令切换用户时需要知道当前用户的密码。",
      "使用sudo命令切换用户时需要知道待切换用户的密码。",
      "即便当前用户为root用户，切换用户时也必须输入用户密码"
    ],
    "answer": "A",
    "explanation": "正确答案 A。su 与 sudo 都用于切换用户身份；sudo 只需输入当前用户密码并按配置授权，相对更安全。B 错：su 需要目标用户的密码；C 错：sudo 需要当前用户密码；D 错：root 切换用户通常不需要输入密码。",
    "exam": "exam1"
  },
  {
    "id": 13,
    "type": "single",
    "stem": "在Linux中，系统管理员(root)状态下的提示符是（ ）。",
    "options": [
      "%",
      "$",
      "#",
      ">"
    ],
    "answer": "C",
    "explanation": "正确答案 C。root 用户提示符为 #，普通用户为 $；% 常见于 csh，> 是重定向符号。",
    "exam": "exam1"
  },
  {
    "id": 14,
    "type": "single",
    "stem": "文件exer1的访问权限为rw-r--r--，现要增加所有用户的执行权限和同组用户的写权限，下列命令正确的是（ ）。",
    "options": [
      "chmod a+x g+w exer1",
      "chmod o+x exer1",
      "hmod g+w exer1",
      "chmod 765 exer1"
    ],
    "answer": "A",
    "explanation": "正确答案 A。原权限 rw-r--r--（644）。a+x 给所有用户加执行权限，g+w 给同组用户加写权限，结果为 rwxrwxr-x（775）；chmod 775 exer1 也等价。",
    "exam": "exam1"
  },
  {
    "id": 15,
    "type": "single",
    "stem": "已知某用户stud1，其用户目录为/home/stud1。分页显示当前目录下的所有文件的文件或目录名、用户组、用户、文件大小、文件或目录权限、文件创建时间等信息的命令是（ ）。",
    "options": [
      "more ls -al",
      "ls -al | more",
      "more -al ls",
      "more < ls -al"
    ],
    "answer": "B",
    "explanation": "正确答案 B。ls -al 以长格式列出当前目录所有文件（含隐藏文件）的权限、所有者、所属组、大小、时间等；管道 | 把输出交给 more 分页显示。",
    "exam": "exam1"
  },
  {
    "id": 16,
    "type": "multiple",
    "stem": "属于多用户多任务的操作系统是",
    "options": [
      "Linux",
      "Dos",
      "UNIX",
      "Windows"
    ],
    "answers": [
      "A",
      "C",
      "D"
    ],
    "explanation": "正确答案 ACD。Linux、UNIX、Windows 都是多用户多任务操作系统；DOS 是单用户单任务。",
    "exam": "exam1"
  },
  {
    "id": 17,
    "type": "judge",
    "stem": "POSIX标准的初衷是提高Unix环境下应用程序的可移植性，保证应用程序的源码可以移植到多种操作系统上并正常运行。",
    "answer": "正确",
    "explanation": "正确。POSIX 为类 UNIX 系统定义统一的接口标准，目的是提高应用程序的可移植性，让源码可以在多种操作系统上编译运行。",
    "exam": "exam1"
  },
  {
    "id": 18,
    "type": "judge",
    "stem": "实际上，在如今的Linux操作系统中，林纳斯·托瓦兹编写的代码在Linux源码中只占据一小部分。",
    "answer": "正确",
    "explanation": "正确。如今的 Linux 由全球大量开发者共同维护，Linus 本人编写的代码只占很小一部分。",
    "exam": "exam1"
  },
  {
    "id": 19,
    "type": "judge",
    "stem": "在Linux系统中，所有文件的路径都从根目录开始。",
    "answer": "正确",
    "explanation": "正确。Linux 采用单一的树状目录结构，根目录 / 是顶点，绝对路径都从 / 开始。",
    "exam": "exam1"
  },
  {
    "id": 20,
    "type": "judge",
    "stem": "Linux是一种开放源代码、可自由传播的计算机操作系统，其目的是建立不受任何商品化软件版权制约、全世界都能自由使用的类UNIX系统。",
    "answer": "正确",
    "explanation": "正确。Linux 是开放源代码、可自由传播的类 UNIX 操作系统，其目的正是建立不受商业软件版权制约、可自由使用的系统。",
    "exam": "exam1"
  },
  {
    "id": 21,
    "type": "fill",
    "stem": "主引导记录MBR中包含一个实现引导加载功能的程序——{0} Loader。",
    "blanks": [
      {
        "accept": [
          "Boot",
          "boot"
        ]
      }
    ],
    "explanation": "Boot。MBR（主引导记录）中包含引导加载程序 Boot Loader，负责加载操作系统内核。",
    "exam": "exam1"
  },
  {
    "id": 22,
    "type": "fill",
    "stem": "Linux系统中只有一个树状结构，{0}位于所有目录和文件的顶端，是唯一的根结点(填写汉字)。",
    "blanks": [
      {
        "accept": [
          "根目录"
        ]
      }
    ],
    "explanation": "根目录。/ 是目录树的唯一根节点，位于所有目录和文件顶端。",
    "exam": "exam1"
  },
  {
    "id": 23,
    "type": "fill",
    "stem": "当Linux部署完成后，除了直接在服务器上进行操作，还可以通过网络进行远程连接访问。Linux中用于网络传输的协议为{0}；用于远程文件管理的协议为{1}(只填写小写字母)。",
    "blanks": [
      {
        "accept": [
          "ssh"
        ],
        "caseSensitive": true
      },
      {
        "accept": [
          "sftp"
        ],
        "caseSensitive": true
      }
    ],
    "explanation": "ssh；sftp。SSH 用于加密远程登录和网络传输，SFTP 用于远程文件管理。题目要求只填小写字母，所以写 ssh、sftp。",
    "exam": "exam1"
  },
  {
    "id": 24,
    "type": "fill",
    "stem": "在Linux下有一文件列表内容如下：lrwxrwxrwx 1 hawkeye users 6 jul 18 09:41 nurse2→nurse1要完整显示如上文件类别信息，应该使用什么命令？{0}",
    "blanks": [
      {
        "accept": [
          "ls -l"
        ]
      }
    ],
    "explanation": "ls -l。长格式列出文件，可显示文件类型、权限、链接数、所有者、所属组、大小、时间等完整信息；示例中的 lrwxrwxrwx 就是长格式输出。",
    "exam": "exam1"
  },
  {
    "id": 25,
    "type": "fill",
    "stem": "在Linux系统中，压缩文件后生成后缀为.gz文件的命令是{0}。",
    "blanks": [
      {
        "accept": [
          "gzip"
        ]
      }
    ],
    "explanation": "gzip。gzip 压缩文件生成 .gz 文件；bzip2 生成 .bz2，xz 生成 .xz。",
    "exam": "exam1"
  },
  {
    "id": 26,
    "type": "fill",
    "stem": "使用su或sudo命令切换用户后，使用{0}命令可退出目标用户。",
    "blanks": [
      {
        "accept": [
          "exit"
        ]
      }
    ],
    "explanation": "exit。exit 退出当前 Shell（目标用户会话）；登录 Shell 也可以用 logout。",
    "exam": "exam1"
  },
  {
    "id": 27,
    "type": "fill",
    "stem": "假设当前系统中有一个用户itheima，则删除该用户，且在同时删除用户相关文件的命令是：{0}。",
    "blanks": [
      {
        "accept": [
          "userdel -r itheima",
          "userdel --remove itheima"
        ]
      }
    ],
    "explanation": "userdel -r itheima。-r 表示删除用户时一并删除其家目录和邮件等相关文件；不加 -r 只删账户。",
    "exam": "exam1"
  },
  {
    "id": 28,
    "type": "fill",
    "stem": "一个文件的权限-rw-rw-r--，这个文件所有者的权限是{0}(填写小写英文字母的缩写)。",
    "blanks": [
      {
        "accept": [
          "rw"
        ]
      }
    ],
    "explanation": "rw。-rw-rw-r-- 的所有者权限段是 rw-，按要求写小写缩写 rw。",
    "exam": "exam1"
  },
  {
    "id": 29,
    "type": "fill",
    "stem": "为了达到使文件的所有者有读(r)和写(w)的许可，而其他用户只能进行只读访问，在设置文件的许可值时，应当设为{0}。",
    "blanks": [
      {
        "accept": [
          "644"
        ]
      }
    ],
    "explanation": "644。所有者 rw- 为 6，组 r-- 为 4，其他 r-- 为 4，即 644。",
    "exam": "exam1"
  },
  {
    "id": 30,
    "type": "fill",
    "stem": "Linux是一个基于命令行的操作系统，Linux命令中的选项分为{0}和长选项。",
    "blanks": [
      {
        "accept": [
          "短选项"
        ]
      }
    ],
    "explanation": "短选项。Linux 命令选项分为短选项（单横线，如 -l）和长选项（双横线，如 --long）。",
    "exam": "exam1"
  },
  {
    "id": 31,
    "type": "short",
    "stem": "按照以下要求写出相应命令：\n新建一个组group1的命令是 {0}，新建一个系统组group2的命令是 {1}。\n将用户组group1的组名改为group_1的命令是 {2}。\n删除用户组group_1的命令是 {3}。\n修改用户组属性使用 {4} 命令。",
    "blanks": [
      {
        "accept": [
          "groupadd group1"
        ]
      },
      {
        "accept": [
          "groupadd -r group2",
          "groupadd --system group2"
        ]
      },
      {
        "accept": [
          "groupmod -n group_1 group1",
          "groupmod --new-name group_1 group1"
        ]
      },
      {
        "accept": [
          "groupdel group_1"
        ]
      },
      {
        "accept": [
          "groupmod"
        ]
      }
    ],
    "explanation": "① groupadd group1 ② groupadd -r group2（或 --system）③ groupmod -n group_1 group1 ④ groupdel group_1 ⑤ groupmod。groupadd 新建组；-r 创建系统组；groupmod -n 改组名；groupdel 删除组；groupmod 修改组属性。",
    "exam": "exam1"
  },
  {
    "id": 32,
    "type": "short",
    "stem": "用于更新文件的时间标签使用 {0} 命令；\n将当前目录下的aaa目录中所有内容包括子目录复制到/bbb/ccc中使用 {1} 命令；\n统计/etc/passwd文件的行数使用 {2} 命令；在该文件中查找包含root的行使用 {3} 命令；{4} 命令可以借助关键字查找文件或目录，但功能比locate强大。",
    "blanks": [
      {
        "accept": [
          "touch"
        ]
      },
      {
        "accept": [
          "cp -r aaa /bbb/ccc",
          "cp -R aaa /bbb/ccc",
          "cp -r aaa/* /bbb/ccc",
          "cp -r aaa/ /bbb/ccc"
        ]
      },
      {
        "accept": [
          "wc -l /etc/passwd"
        ]
      },
      {
        "accept": [
          "grep root /etc/passwd"
        ]
      },
      {
        "accept": [
          "find"
        ]
      }
    ],
    "explanation": "① touch ② cp -r aaa /bbb/ccc ③ wc -l /etc/passwd ④ grep root /etc/passwd ⑤ find。touch 更新时间标签；cp -r 递归复制目录；wc -l 统计行数；grep 按内容查找；find 按名称/属性查找文件，功能强于 locate。",
    "exam": "exam1"
  },
  {
    "id": 33,
    "type": "single",
    "stem": "以下哪个选项是属于进程的状态（ ）。",
    "options": [
      "运行态、就绪态和睡眠态",
      "精确态、模糊态和随机态",
      "准备态、执行态和退出态",
      "手工态、自动态和自由态"
    ],
    "answer": "A",
    "explanation": "正确答案 A。进程的常见状态有运行态、就绪态、阻塞态（睡眠态）等；B、C、D 中的名称不是标准进程状态。",
    "exam": "exam2"
  },
  {
    "id": 34,
    "type": "single",
    "stem": "以下关于Vi编辑器的各选项中，不正确的是。",
    "options": [
      "在Vi编辑器中，可通过\"Esc\"从插入模式切换到底行模式",
      "Vi编辑器的底行模式和命令模式间无须切换",
      "Vi编辑器的工作模式有三种，分别为：命令模式、插入模式和底行模式",
      "在Vi编辑器中，插入模式和底行模式可以直接切换"
    ],
    "answer": "D",
    "explanation": "正确答案 D。Vi 有三种工作模式：命令模式、插入模式、底行模式。插入模式不能直接切换到底行模式，需要先按 Esc 回到命令模式，再输入冒号进入底行模式。",
    "exam": "exam2"
  },
  {
    "id": 35,
    "type": "single",
    "stem": "下列各选项中哪个选项不属于Vi编辑器的工作模式？",
    "options": [
      "视图模式",
      "插入模式",
      "命令模式",
      "底行模式"
    ],
    "answer": "A",
    "explanation": "正确答案 A。Vi 的工作模式为命令模式、插入模式、底行模式，没有\"视图模式\"。",
    "exam": "exam2"
  },
  {
    "id": 36,
    "type": "single",
    "stem": "在vi编辑器中的命令模式下，键入（ ）可在光标当前所在行下添加一新行。",
    "options": [
      "a",
      "o",
      "A",
      "i"
    ],
    "answer": "B",
    "explanation": "正确答案 B。命令模式下按 o 在当前行下方新开一行并进入插入模式；O 在当前行上方新开；i 在光标前插入；a 在光标后追加；A 在行尾追加。",
    "exam": "exam2"
  },
  {
    "id": 37,
    "type": "single",
    "stem": "下列环境变量中，哪一项保存了bash的提示符？",
    "options": [
      "$PWD",
      "$PS1",
      "$PS2",
      "$HOME"
    ],
    "answer": "B",
    "explanation": "正确答案 B。PS1 保存主命令提示符；PS2 是续行提示符；PWD 是当前工作目录；HOME 是用户家目录。",
    "exam": "exam2"
  },
  {
    "id": 38,
    "type": "single",
    "stem": "关于重定向，下列描述中错误的是。",
    "options": [
      "若将输出重定向到文件，可以使用>>符号进行追加",
      "Linux系统中的输入输出有标准输入、标准输出、标准错误三种",
      "输入重定向符号为>、输出重定向和错误重定向的符号为<",
      "重定向标准错误时，文件描述符不可省略"
    ],
    "answer": "C",
    "explanation": "正确答案 C。Linux 标准输入/输出/错误分别为 stdin、stdout、stderr。输入重定向用 <，输出重定向用 >（追加重定向用 >>）；重定向标准错误需写文件描述符 2>，不可省略。C 把符号说反了。",
    "exam": "exam2"
  },
  {
    "id": 39,
    "type": "single",
    "stem": "在bash中，快捷键【Ctrl+Z】的作用是什么？",
    "options": [
      "将前台任务转入后台",
      "给当前文件加上.eof",
      "注销当前用户",
      "中止前台任务"
    ],
    "answer": "A",
    "explanation": "正确答案 A。Ctrl+Z 挂起（暂停）前台任务并转入后台；Ctrl+C 中止前台任务；Ctrl+D 结束输入/退出；Ctrl+R 搜索历史命令。",
    "exam": "exam2"
  },
  {
    "id": 40,
    "type": "single",
    "stem": "下列选项中，哪一个文件可用于查看系统支持的Shell类型。",
    "options": [
      "etc/bin/shells",
      "./bin/sells",
      "./user/bin/shells",
      "./etc/shells"
    ],
    "answer": "D",
    "explanation": "正确答案 D。/etc/shells 文件列出系统支持的 Shell 类型；选项 D 写作 ./etc/shells（少了开头的 /），是四项中最接近正确路径的。",
    "exam": "exam2"
  },
  {
    "id": 41,
    "type": "single",
    "stem": "有文件file包含如下几个字符串：abominable、abominate、anomie、atomize，则下列选项中，哪一个命令能将它们都匹配出来。",
    "options": [
      "egrep 'a.omi(nabl|nat|z|)e' file;",
      "sed -v 'a.omi*' file;",
      "grep 'a.omi(nabl|nat|z|)' file;",
      "awk '/a.omi*' {print"
    ],
    "answer": "A",
    "explanation": "正确答案 A。egrep 支持扩展正则。A 的 a.omi(nabl|nat|z|)e 可匹配 abominable（a.omi+nabl+e）、abominate（a.omi+nat+e）、anomie（a.omi+空+e）、atomize（a.omi+z+e）。B 的 sed -v 选项不存在；C 的 grep 基础正则不支持 | 和 ()；D 语法错误。",
    "exam": "exam2"
  },
  {
    "id": 42,
    "type": "single",
    "stem": "下列哪一项命令可以列出当前目录下以字符a开头的文件。",
    "options": [
      "ls | grep !a",
      "ls | grep ?a",
      "ls | grep *a",
      "ls | grep ^a"
    ],
    "answer": "D",
    "explanation": "正确答案 D。正则中 ^ 表示行首，^a 匹配以 a 开头的行；!a、?a、*a 都不是正确的行首匹配写法。",
    "exam": "exam2"
  },
  {
    "id": 43,
    "type": "single",
    "stem": "关于定义变量，下列哪一项是正确的。",
    "options": [
      "set NAME=\"Tom\"",
      "NAME=\"Tom\"",
      "set $NAME=\"Tom\"",
      "NAME set=\"Tom\""
    ],
    "answer": "B",
    "explanation": "正确答案 B。Shell 定义变量的格式为 变量名=值，等号两边不能有空格，如 NAME=\"Tom\"；set 用于显示变量，不这样定义变量。",
    "exam": "exam2"
  },
  {
    "id": 44,
    "type": "single",
    "stem": "下列符号中，哪一项是\"并且\"的意思。",
    "options": [
      "||",
      "$$",
      "&&",
      "!"
    ],
    "answer": "C",
    "explanation": "正确答案 C。&& 表示逻辑与（并且），前一个命令成功才执行后一个；|| 表示逻辑或；$$ 是当前 Shell 的进程号；! 表示逻辑非。",
    "exam": "exam2"
  },
  {
    "id": 45,
    "type": "single",
    "stem": "下列哪一项命令可以用于搜索文本？",
    "options": [
      "sort",
      "gzip",
      "grep",
      "find"
    ],
    "answer": "C",
    "explanation": "正确答案 C。grep 用于在文件或文本中搜索匹配的内容；sort 排序；gzip 压缩；find 按名称查找文件。",
    "exam": "exam2"
  },
  {
    "id": 46,
    "type": "single",
    "stem": "在bash中，export的命令作用是什么？",
    "options": [
      "在子Shell中运行命令",
      "在子Shell中使用命令历史记录",
      "为其他应用程序设置环境变量",
      "提供nfs分区给网络中的其他系统使用"
    ],
    "answer": "C",
    "explanation": "正确答案 C。export 把变量导出为环境变量，供当前 Shell 及其子进程和其他应用程序使用；A、B 与 export 无关；D 是 NFS 服务。",
    "exam": "exam2"
  },
  {
    "id": 47,
    "type": "single",
    "stem": "关于正则表达式，下列说法中正确的是。",
    "options": [
      "正则表达式是Shell的内建命令",
      "元字符\"+\"表示可以匹配前导字符0次",
      "正则表达式包括基础正则表达式和扩展正则表达式两种",
      "元字符\".\"可以匹配任意单个字符"
    ],
    "answer": "C",
    "explanation": "正确答案 C。正则表达式不是 Shell 内建命令，而是文本匹配规则；+ 在扩展正则中表示前导字符出现 1 次或多次（* 才是 0 次或多次）；正则分为基础正则（BRE）和扩展正则（ERE）两类。D 中 . 一般匹配除换行外的任意单个字符，表述不够严谨，故本题选 C。",
    "exam": "exam2"
  },
  {
    "id": 48,
    "type": "multiple",
    "stem": "Linux中与进程管理相关的命令是",
    "options": [
      "bg",
      "kill",
      "mv",
      "jobs"
    ],
    "answers": [
      "A",
      "B",
      "D"
    ],
    "explanation": "正确答案 ABD。bg 将挂起任务放到后台运行；kill 终止进程；jobs 查看后台作业，都与进程管理相关。mv 是移动/重命名文件的命令。",
    "exam": "exam2"
  },
  {
    "id": 49,
    "type": "multiple",
    "stem": "使用grep命令搜索/etc/passwd文件中有多少行包含\"nologin\"，则下列命令中正确的是。",
    "options": [
      "grep 'nologin' -c /etc/passwd",
      "grep /etc/passwd -c 'nologin'",
      "grep -c /etc/paawd 'nologin'",
      "grep -c 'nologin' /etc/passwd"
    ],
    "answers": [
      "A",
      "D"
    ],
    "explanation": "正确答案 AD。grep -c 统计匹配行数，选项与模式顺序可以调整。A：grep 'nologin' -c /etc/passwd 正确；D：grep -c 'nologin' /etc/passwd 正确。B 把文件放在模式位置，错误；C 的路径 /etc/paawd 拼错。",
    "exam": "exam2"
  },
  {
    "id": 50,
    "type": "judge",
    "stem": "进程在获取CPU之前，必须先获取所需的所有资源。",
    "answer": "正确",
    "explanation": "正确。进程进入就绪态前已获得除 CPU 外的所有必要资源，等待 CPU 调度，因此获取 CPU 之前必须先获得所需资源。",
    "exam": "exam2"
  },
  {
    "id": 51,
    "type": "judge",
    "stem": "一个硬盘最多能有1个扩展分区。",
    "answer": "正确",
    "explanation": "正确。一个硬盘最多只能有 1 个扩展分区。",
    "exam": "exam2"
  },
  {
    "id": 52,
    "type": "judge",
    "stem": "一个硬盘最多能有3个主分区。",
    "answer": "错误",
    "explanation": "错误。一个硬盘最多可有 4 个主分区，不是 3 个。",
    "exam": "exam2"
  },
  {
    "id": 53,
    "type": "judge",
    "stem": "一个硬盘最多能有4个主分区。",
    "answer": "正确",
    "explanation": "正确。一个硬盘最多可有 4 个主分区。",
    "exam": "exam2"
  },
  {
    "id": 54,
    "type": "judge",
    "stem": "一个硬盘最多能有3个扩展分区。",
    "answer": "错误",
    "explanation": "错误。一个硬盘最多只能有 1 个扩展分区，不是 3 个。",
    "exam": "exam2"
  },
  {
    "id": 55,
    "type": "judge",
    "stem": "Shell的自动补齐功能只能补齐命令而不能自动补齐目录、文件。",
    "answer": "错误",
    "explanation": "错误。Tab 自动补齐既能补全命令，也能补全目录和文件名。",
    "exam": "exam2"
  },
  {
    "id": 56,
    "type": "judge",
    "stem": "用户不能自定义环境变量。",
    "answer": "错误",
    "explanation": "错误。用户可以用 export 自定义环境变量，例如 export MYVAR=value。",
    "exam": "exam2"
  },
  {
    "id": 57,
    "type": "judge",
    "stem": "输出重定向的符号为<。",
    "answer": "错误",
    "explanation": "错误。输出重定向符号是 >，< 是输入重定向。",
    "exam": "exam2"
  },
  {
    "id": 58,
    "type": "judge",
    "stem": "可以使用快捷键【Ctrl+T】查找历史命令。",
    "answer": "错误",
    "explanation": "错误。查找历史命令的快捷键通常是 Ctrl+R，不是 Ctrl+T。",
    "exam": "exam2"
  },
  {
    "id": 59,
    "type": "judge",
    "stem": "Shell中的if判断结构以if开头，fi结尾。",
    "answer": "正确",
    "explanation": "正确。Shell 的 if 结构以 if 开头、fi 结尾。",
    "exam": "exam2"
  },
  {
    "id": 60,
    "type": "judge",
    "stem": "awk命令无法与正则表达式结合使用。",
    "answer": "错误",
    "explanation": "错误。awk 支持正则表达式，可用 /pattern/ 或 ~ 进行匹配。",
    "exam": "exam2"
  },
  {
    "id": 61,
    "type": "judge",
    "stem": "grep可以一次对多个文件进行搜索。",
    "answer": "正确",
    "explanation": "正确。grep 命令后可以跟多个文件名，一次搜索多个文件。",
    "exam": "exam2"
  },
  {
    "id": 62,
    "type": "judge",
    "stem": "单引号可以穿插使用，即在一对单引号中插入另一对单引号。",
    "answer": "错误",
    "explanation": "错误。单引号内不能直接嵌套单引号，需要先结束再开始，或改用双引号/转义。",
    "exam": "exam2"
  },
  {
    "id": 63,
    "type": "judge",
    "stem": "Shell中的循环结构只有for与while。",
    "answer": "错误",
    "explanation": "错误。Shell 的循环结构有 for、while、until 三种。",
    "exam": "exam2"
  },
  {
    "id": 64,
    "type": "judge",
    "stem": "sed一次只能处理一个文本编辑任务。",
    "answer": "错误",
    "explanation": "错误。sed 可以用多个 -e 或多个编辑命令一次处理多个文本编辑任务。",
    "exam": "exam2"
  },
  {
    "id": 65,
    "type": "fill",
    "stem": "显示软件包vsftp的详细信息使用{0}命令；删除软件包vsftp使用{1}命令(不要带任何选项)。",
    "blanks": [
      {
        "accept": [
          "rpm -qi vsftp",
          "rpm -qi vsftpd"
        ]
      },
      {
        "accept": [
          "rpm -e vsftp",
          "rpm -e vsftpd"
        ]
      }
    ],
    "explanation": "rpm -qi vsftp；rpm -e vsftp。rpm -qi 显示软件包详细信息（-q 查询、-i 显示信息）；rpm -e 删除/卸载软件包（不带选项）。实际软件包名常为 vsftpd，本题题干写 vsftp，按题干作答。",
    "exam": "exam2"
  },
  {
    "id": 66,
    "type": "fill",
    "stem": "目录结构只是一个逻辑概念，只有以{0}的方式，将目录结构与物理存储设备关联起来，才能通过目录结构访问磁盘上的数据。",
    "blanks": [
      {
        "accept": [
          "挂载"
        ]
      }
    ],
    "explanation": "挂载。Linux 中目录结构是逻辑概念，需要把分区挂载（mount）到目录上，才能通过目录访问物理存储。",
    "exam": "exam2"
  },
  {
    "id": 67,
    "type": "fill",
    "stem": "磁盘分区使用的命令是{0}",
    "blanks": [
      {
        "accept": [
          "fdisk",
          "parted"
        ]
      }
    ],
    "explanation": "fdisk。fdisk 用于磁盘分区；df 用于查看磁盘空间使用情况，不能分区。",
    "exam": "exam2"
  },
  {
    "id": 68,
    "type": "fill",
    "stem": "要将/dev/sda5格式化成ext4分区，使用命令{0}",
    "blanks": [
      {
        "accept": [
          "mkfs -t ext4 /dev/sda5",
          "mkfs.ext4 /dev/sda5"
        ]
      }
    ],
    "explanation": "mkfs -t ext4 /dev/sda5。mkfs -t ext4 指定文件系统类型并格式化分区；也可写作 mkfs.ext4 /dev/sda5。",
    "exam": "exam2"
  },
  {
    "id": 69,
    "type": "fill",
    "stem": "随着磁盘的发展，RAID技术更侧重于提高磁盘容错功能与传输速率，以提升{0}。",
    "blanks": [
      {
        "accept": [
          "磁盘性能"
        ]
      }
    ],
    "explanation": "磁盘性能。RAID 技术通过容错和提升传输速率来提高磁盘性能。",
    "exam": "exam2"
  },
  {
    "id": 70,
    "type": "fill",
    "stem": "Vi编辑器中的插入模式和{0}模式之间不能直接切换。",
    "blanks": [
      {
        "accept": [
          "底行"
        ]
      }
    ],
    "explanation": "底行。Vi 的插入模式与底行模式不能直接切换，需要先回到命令模式。",
    "exam": "exam2"
  },
  {
    "id": 71,
    "type": "fill",
    "stem": "通配符{0}(写中文)可以与任何单个字符匹配。",
    "blanks": [
      {
        "accept": [
          "问号"
        ]
      }
    ],
    "explanation": "问号。通配符 ? 匹配任意单个字符；* 匹配任意多个字符。",
    "exam": "exam2"
  },
  {
    "id": 72,
    "type": "fill",
    "stem": "Shell中全是使用数字命名的变量是{0}。",
    "blanks": [
      {
        "accept": [
          "位置参数",
          "位置变量"
        ]
      }
    ],
    "explanation": "位置参数（也接受\"位置变量\"）。Shell 中 $1、$2 等用数字命名，称为位置参数，用于接收命令行参数。",
    "exam": "exam2"
  },
  {
    "id": 73,
    "type": "fill",
    "stem": "Shell提供了{0}和{1}用于退出循环。",
    "blanks": [
      {
        "accept": [
          "break"
        ]
      },
      {
        "accept": [
          "continue"
        ]
      }
    ],
    "explanation": "break；continue。break 退出整个循环；continue 跳过本次循环剩余语句，进入下一次循环。",
    "exam": "exam2"
  },
  {
    "id": 74,
    "type": "fill",
    "stem": "使用grep命令搜索file文件中包含字符串\"abc\"的所有行，命令为{0}(答案中如果有双引号不要输入，默认自动添加双引号)。",
    "blanks": [
      {
        "accept": [
          "grep abc file"
        ]
      }
    ],
    "explanation": "grep abc file。grep 后接模式 abc 和文件名 file，搜索包含 abc 的行；题目说明双引号不用输入。",
    "exam": "exam2"
  },
  {
    "id": 75,
    "type": "fill",
    "stem": "环境变量{0}是从Shell中查找命令的目录列表，{1}显示当前工作目录路径。",
    "blanks": [
      {
        "accept": [
          "PATH"
        ]
      },
      {
        "accept": [
          "pwd"
        ]
      }
    ],
    "explanation": "PATH；pwd。PATH 是 Shell 查找命令的目录列表（环境变量）；pwd 命令显示当前工作目录路径。",
    "exam": "exam2"
  },
  {
    "id": 76,
    "type": "fill",
    "stem": "在Shell中，{0}循环结构只有当条件为假时才会执行循环操作。",
    "blanks": [
      {
        "accept": [
          "until"
        ]
      }
    ],
    "explanation": "until。until 循环在条件为假时执行循环体，条件为真时退出；while 是条件为真时执行。",
    "exam": "exam2"
  },
  {
    "id": 77,
    "type": "fill",
    "stem": "Shell中的{0}(写中文)可以屏蔽Shell元字符的功能。",
    "blanks": [
      {
        "accept": [
          "单引号"
        ]
      }
    ],
    "explanation": "单引号。单引号内的字符都作为普通字符，屏蔽 Shell 元字符的特殊含义（如 *、?、$ 等）。",
    "exam": "exam2"
  },
  {
    "id": 78,
    "type": "single",
    "exam": "exam1",
    "stem": "Linux操作系统的应用领域极其广泛，在下列选项中，哪些可能用到了Linux操作系统？",
    "options": [
      "以上全部",
      "机顶盒",
      "手机",
      "汽车"
    ],
    "answer": "A",
    "explanation": "正确答案 A。Linux 应用领域非常广泛：机顶盒、手机（Android 基于 Linux 内核）、汽车（车载信息娱乐系统）、服务器、超级计算机、嵌入式设备等都使用了 Linux，所以选「以上全部」。",
    "src": "1-1"
  },
  {
    "id": 79,
    "type": "single",
    "exam": "exam1",
    "stem": "下面对Linux系统启动过程中顺序描述正确的是：5.BIOS首先获取系统启动控制权，4.在BIOS读取MBR中的引导加载程序后，系统启动控制权由BIOS移交到MBR，3.MBR中的引导加载程序Boot Loader获取操作系统对应的内核，2.将内核加载到内存中，1.systemed进程启动。",
    "options": [
      "23154",
      "21345",
      "54321",
      "12345"
    ],
    "answer": "C",
    "explanation": "正确答案 C。启动顺序：5. BIOS 获取控制权 → 4. BIOS 读取 MBR 并把控制权交给引导加载程序 → 3. Boot Loader 加载操作系统内核 → 2. 内核被加载到内存 → 1. systemd 进程启动。按题号排列即 5→4→3→2→1，选 54321。",
    "src": "1-3"
  },
  {
    "id": 80,
    "type": "single",
    "exam": "exam1",
    "stem": "为了将当前目录下的压缩归档文件myftp.tar.gz解压缩，我们可以使用命令（）。",
    "options": [
      "tar -xvf myftp.tar.gz",
      "tar -vzf myftp.tar.gz",
      "tar -xvz myftp.tar.gz",
      "tar -xvzf myftp.tar.gz"
    ],
    "answer": "D",
    "explanation": "正确答案 D。tar -xvzf myftp.tar.gz：x 解压、v 显示过程、z 用 gzip 处理 .tar.gz、f 指定归档文件。A 缺少 z（不能解 .gz），B 的 -vzf 少了 x（不会解包），C 的 -xvz 少了 f（没有指定文件），都不完整。",
    "src": "1-4"
  },
  {
    "id": 81,
    "type": "single",
    "exam": "exam1",
    "stem": "假设当前有一文件file1，其权限为rwxr--r--，则在以下命令中，哪个命令可以使该文件所属组拥有对该文件的执行权限？（ ）",
    "options": [
      "chown g+x file1",
      "chmod o+x file1",
      "chmod a+x file1",
      "chmod 644 file1"
    ],
    "answer": "C",
    "explanation": "正确答案 C。题目要求让所属组拥有执行权限：选项中没有 chmod g+x，chmod o+x 只给其他用户加执行位，chmod 644 去掉了执行位；chmod a+x 给所有者、所属组和其他用户都加上执行权限（包含所属组），所以选 C。",
    "src": "1-6"
  },
  {
    "id": 82,
    "type": "single",
    "exam": "exam1",
    "stem": "一个文件名字为rr.gz，可以用来解压缩的命令是（ ）。",
    "options": [
      "tar;",
      "bzip2;",
      "gzip;",
      "uncompress;"
    ],
    "answer": "C",
    "explanation": "正确答案 C。.gz 是 gzip 压缩格式，用 gzip -d rr.gz 或 gunzip rr.gz 解压；bzip2 处理 .bz2，tar 处理 .tar 归档，uncompress 处理 .Z。",
    "src": "1-7"
  },
  {
    "id": 83,
    "type": "single",
    "exam": "exam1",
    "stem": "在下列命令中，不能显示文本文件内容的命令是（ ）。",
    "options": [
      "more",
      "tail",
      "join",
      "less"
    ],
    "answer": "C",
    "explanation": "正确答案 C。more、less、tail 都能显示文本内容（more/less 分页，tail 显示末尾若干行）；join 用于按公共字段合并两个文件的行，不能直接显示文本内容。",
    "src": "1-8"
  },
  {
    "id": 84,
    "type": "single",
    "exam": "exam1",
    "stem": "怎样显示当前目录？（）",
    "options": [
      "who",
      "cd",
      "ls",
      "pwd"
    ],
    "answer": "D",
    "explanation": "正确答案 D。pwd（print working directory）显示当前所在目录；ls 列出目录内容，cd 切换目录，who 显示当前登录用户。",
    "src": "1-10"
  },
  {
    "id": 85,
    "type": "single",
    "exam": "exam1",
    "stem": "Linux文件权限一共10位长度，分成四段，第三段表示的内容是（ ）。",
    "options": [
      "文件所有者的权限",
      "文件所有者所在组的权限",
      "其他用户的权限",
      "文件类型"
    ],
    "answer": "B",
    "explanation": "正确答案 B。10 位权限：第 1 位是文件类型（- 普通文件、d 目录、l 链接等），第 2-4 位是文件所有者权限，第 5-7 位是文件所有者所在组的权限，第 8-10 位是其他用户的权限。题目问「第三段」，即第 5-7 位，选 B。",
    "src": "1-13"
  },
  {
    "id": 86,
    "type": "single",
    "exam": "exam1",
    "stem": "在给定文件中查找与设定条件相符字符串的命令为（ ）。",
    "options": [
      "gzip",
      "grep",
      "sort",
      "find"
    ],
    "answer": "B",
    "explanation": "正确答案 B。grep 用于在文件中查找与条件相符的字符串（按内容搜索）；find 按文件名/属性查找，sort 排序，gzip 压缩。",
    "src": "1-15"
  },
  {
    "id": 87,
    "type": "judge",
    "exam": "exam1",
    "stem": "Linux操作系统在服务器、超级计算机、嵌入式系统等领域都有广泛应用。",
    "answer": "正确",
    "explanation": "正确。Linux 在服务器、超级计算机、嵌入式系统（路由器、智能设备等）领域都有广泛应用。",
    "src": "1-18"
  },
  {
    "id": 88,
    "type": "judge",
    "exam": "exam1",
    "stem": "Linux操作系统是Unix操作系统的一个克隆版本。",
    "answer": "正确",
    "explanation": "正确。Linux 是类 Unix 操作系统，最初由 Linus Torvalds 参考 Unix/Minix 设计编写，教材常表述为「Unix 操作系统的一个克隆版本」。",
    "src": "1-19"
  },
  {
    "id": 89,
    "type": "judge",
    "exam": "exam1",
    "stem": "SFTP即安全Shell协议，是远程文件管理中用到的协议，该协议通过高强度的加密算法，提高了数据传输的安全性。",
    "answer": "错误",
    "explanation": "错误。SFTP 是 SSH File Transfer Protocol（SSH 文件传输协议），用于远程文件管理；「安全 Shell 协议」是 SSH（Secure Shell）的描述，题目把两者混淆了。",
    "src": "1-20"
  },
  {
    "id": 90,
    "type": "fill",
    "exam": "exam1",
    "stem": "增加一个用户的命令是{0}。",
    "blanks": [
      {
        "accept": [
          "useradd"
        ]
      }
    ],
    "explanation": "useradd。useradd 命令用于新建用户；userdel 删除用户，passwd 修改密码。",
    "src": "1-25"
  },
  {
    "id": 91,
    "type": "fill",
    "exam": "exam1",
    "stem": "将备份文件打包/解包的命令是{0}",
    "blanks": [
      {
        "accept": [
          "tar"
        ]
      }
    ],
    "explanation": "tar。tar 命令用于把文件/目录打包成归档文件，也可解包；gzip 只是压缩单个文件，不能打包目录。",
    "src": "1-26"
  },
  {
    "id": 92,
    "type": "fill",
    "exam": "exam1",
    "stem": "Linux文件权限一共10位长度，分成四段，第三段表示的内容是{0}。",
    "blanks": [
      {
        "accept": [
          "文件所有者所在组的权限",
          "所属组的权限",
          "文件所属组的权限",
          "文件所有者所在组权限",
          "文件所属组（组用户）的权限",
          "文件所属组(组用户)的权限",
          "组用户的权限",
          "文件所属组用户的权限"
        ]
      }
    ],
    "explanation": "文件所有者所在组的权限。10 位权限第三段（第 5-7 位）表示所属组用户的权限，如 rwxrw-r-x 中的 rw- 就是组权限。",
    "src": "1-28"
  },
  {
    "id": 93,
    "type": "fill",
    "exam": "exam1",
    "stem": "将/home/stud1/wang目录做归档压缩，压缩后生成wang.tar.gz文件，并将此文件保存到/home目录下，实现此任务的tar命令为{0}。",
    "blanks": [
      {
        "accept": [
          "tar -zcvf /home/wang.tar.gz /home/stud1/wang",
          "tar -czvf /home/wang.tar.gz /home/stud1/wang",
          "tar -zcvf /home/wang.tar.gz -C /home/stud1 wang",
          "tar -czvf /home/wang.tar.gz -C /home/stud1 wang"
        ]
      }
    ],
    "explanation": "tar -zcvf /home/wang.tar.gz /home/stud1/wang。z 用 gzip 压缩、c 创建归档、v 显示过程、f 指定归档文件名，后面跟要打包的目录；也可写成 tar -czvf …。",
    "src": "1-30"
  },
  {
    "id": 94,
    "type": "short",
    "exam": "exam1",
    "stem": "在Linux下有一文件列表内容如下：drwxrwxrwx l hawkeye users 6 jul 18 09:41 nurse2→nurse1。该列表内容的第一列内容drwxrwxrwx中的d，表示该文件是{0}文件。如果该位置是-，表示该文件是{1}文件。rwx含义是读写和{2}权限，三组rwx中的第一组代表{3}权限。更改权限的命令是{4}",
    "blanks": [
      {
        "accept": [
          "目录"
        ]
      },
      {
        "accept": [
          "普通"
        ]
      },
      {
        "accept": [
          "执行"
        ]
      },
      {
        "accept": [
          "文件所有者"
        ]
      },
      {
        "accept": [
          "chmod"
        ]
      }
    ],
    "explanation": "① 目录 ② 普通 ③ 执行 ④ 文件所有者 ⑤ chmod。权限位第 1 位 d 表示目录，- 表示普通文件；rwx 分别是读（read）、写（write）、执行（execute）；三组权限依次是所有者、所属组、其他用户；chmod 用于修改权限。",
    "src": "1-31"
  },
  {
    "id": 95,
    "type": "single",
    "exam": "exam2",
    "stem": "一个硬盘最多能够被分成（）个主分区？",
    "options": [
      "4",
      "1",
      "2",
      "3"
    ],
    "answer": "A",
    "explanation": "正确答案 A。MBR 分区表最多支持 4 个主分区（或 3 个主分区 + 1 个扩展分区）。",
    "src": "2-1"
  },
  {
    "id": 96,
    "type": "single",
    "exam": "exam2",
    "stem": "多道程序设计是指（）。",
    "options": [
      "在一台处理机上同一时刻运行多个程序",
      "在实时系统中并发运行多个程序",
      "在一台处理机上并发运行多个程序",
      "在分布式系统中同一时刻运行多个程序"
    ],
    "answer": "C",
    "explanation": "正确答案 C。多道程序设计是在一台处理机上（内存中同时放入多个程序）并发运行多个程序，宏观上同时、微观上交替执行；「同一时刻运行多个程序」需要多 CPU 并行，不是多道程序设计。",
    "src": "2-2"
  },
  {
    "id": 97,
    "type": "single",
    "exam": "exam2",
    "stem": "一个硬盘最多有（）个扩展分区？",
    "options": [
      "1",
      "4",
      "2",
      "3"
    ],
    "answer": "A",
    "explanation": "正确答案 A。一个硬盘最多只能有 1 个扩展分区，扩展分区内再划分逻辑分区。",
    "src": "2-3"
  },
  {
    "id": 98,
    "type": "single",
    "exam": "exam2",
    "stem": "选出下列选项中用于创建文件系统的命令。（）",
    "options": [
      "fdisk",
      "mount",
      "mkfs",
      "du"
    ],
    "answer": "C",
    "explanation": "正确答案 C。mkfs（make file system）用于创建文件系统（格式化分区）；fdisk 用于磁盘分区，mount 用于挂载，du 统计磁盘占用。",
    "src": "2-4"
  },
  {
    "id": 99,
    "type": "single",
    "exam": "exam2",
    "stem": "表示逻辑与关系的连接符是?",
    "options": [
      ";",
      "!",
      "&&",
      "||"
    ],
    "answer": "C",
    "explanation": "正确答案 C。&& 表示逻辑与（并且）：前面的命令执行成功才执行后面的命令；|| 表示逻辑或，! 表示逻辑非，; 表示顺序执行多条命令。",
    "src": "2-5"
  },
  {
    "id": 100,
    "type": "single",
    "exam": "exam2",
    "stem": "下列选项中，哪一项明显不是Shell的合法循环结构。",
    "options": [
      "until do done;",
      "for do done;",
      "while do done;",
      "do until done;"
    ],
    "answer": "D",
    "explanation": "正确答案 D。Shell 的循环结构有 for…do…done、while…do…done、until…do…done，都以 do 开始循环体、done 结束；D 的「do until done」不是合法写法。",
    "src": "2-6"
  },
  {
    "id": 101,
    "type": "single",
    "exam": "exam2",
    "stem": "下列哪一个选项中的符号具有命令替换功能。",
    "options": [
      "$",
      "一对单引号",
      "一对反引号",
      "一对双引号"
    ],
    "answer": "C",
    "explanation": "正确答案 C。反引号（`命令`）或 $(命令) 具有命令替换功能，先把命令执行结果取出来再放到原位置；单引号是所见即所得，双引号允许变量展开但不做命令替换，$ 用于取变量值。",
    "src": "2-10"
  },
  {
    "id": 102,
    "type": "single",
    "exam": "exam2",
    "stem": "下列选项中，哪一种Shell不是Linux的Shell类型。",
    "options": [
      "csh",
      "bash",
      "ksh",
      "rsh"
    ],
    "answer": "D",
    "explanation": "正确答案 D。Linux 常见 Shell 有 bash、csh、ksh、zsh 等；rsh（remote shell）是远程执行命令的工具/协议，不是 Shell 类型。",
    "src": "2-11"
  },
  {
    "id": 103,
    "type": "single",
    "exam": "exam2",
    "stem": "在文件中查找显示所有以“*”开头的行，下列命令中正确的选项是？",
    "options": [
      "grep \\* file",
      "wc -l *",
      "grep -n * file",
      "find \\* file"
    ],
    "answer": "A",
    "explanation": "正确答案 A。grep \\* file 用反斜杠转义 *，在 file 中查找所有以 * 开头的行；wc -l * 是统计当前目录各文件行数，grep -n * file 中的 * 会被 Shell 展开成文件名，find \\* file 语法不对。",
    "src": "2-14"
  },
  {
    "id": 104,
    "type": "single",
    "exam": "exam2",
    "stem": "有一个Shell脚本demo.sh，则下列哪一项命令不能执行该脚本。",
    "options": [
      "source demo.sh",
      "bash.demo.sh",
      "demo.sh",
      "chmod u+x demo.sh; ./demo.sh"
    ],
    "answer": "C",
    "explanation": "正确答案 C。执行脚本需要可执行权限并用路径运行（./demo.sh），或者用 bash demo.sh、source demo.sh 让 Shell 解释执行；直接输入 demo.sh 时 Shell 不会在当前目录查找（也不在 PATH 中），所以不能执行。选项 B 的 bash.demo.sh 是题目排版把空格写成点，实际应为 bash demo.sh。",
    "src": "2-15"
  },
  {
    "id": 105,
    "type": "multiple",
    "exam": "exam2",
    "stem": "能实现shell脚本循环功能的是",
    "options": [
      "while",
      "for",
      "when",
      "if"
    ],
    "answers": [
      "A",
      "B"
    ],
    "explanation": "正确答案 AB。while 和 for 都是 Shell 的循环结构；if 是条件判断结构，when 不是 Shell 关键字。",
    "src": "2-17"
  },
  {
    "id": 106,
    "type": "judge",
    "exam": "exam2",
    "stem": "在命令后添加&符号，可将命令启动的进程放在后台执行。",
    "answer": "正确",
    "explanation": "正确。在命令末尾加 &，该命令启动的进程在后台执行，Shell 立即返回提示符。",
    "src": "2-19"
  },
  {
    "id": 107,
    "type": "judge",
    "exam": "exam2",
    "stem": "在多道程序设计中，一个CPU上可同时执行多个进程。",
    "answer": "错误",
    "explanation": "错误。多道程序设计让多个进程并发执行，但一个 CPU 同一时刻只能执行一个进程，多个进程是交替占用 CPU 的；同一时刻同时执行需要多 CPU。",
    "src": "2-20"
  },
  {
    "id": 108,
    "type": "judge",
    "exam": "exam2",
    "stem": "进程是程序的一次执行过程。",
    "answer": "正确",
    "explanation": "正确。进程是程序的一次执行过程，是系统进行资源分配和调度的基本单位。",
    "src": "2-21"
  },
  {
    "id": 109,
    "type": "judge",
    "exam": "exam2",
    "stem": "为了更好地组织文件，并提高磁盘的读写效率，为磁盘分区是一个明智的选择。",
    "answer": "正确",
    "explanation": "正确。磁盘分区可以把磁盘划分为多个区域，便于文件组织和管理，并提高磁盘读写效率。",
    "src": "2-22"
  },
  {
    "id": 110,
    "type": "judge",
    "exam": "exam2",
    "stem": "sed命令只能对文本进行编辑，无法对标准输入进行编辑。",
    "answer": "错误",
    "explanation": "错误。sed 默认从标准输入读取数据，也可以从文件读取，因此可以对标准输入进行编辑。",
    "src": "2-24"
  },
  {
    "id": 111,
    "type": "judge",
    "exam": "exam2",
    "stem": "在Shell中，for var in {1..5}与for var in 1 2 3 4 5是等价的。",
    "answer": "正确",
    "explanation": "正确。{1..5} 是 Shell 的大括号展开，会展开为 1 2 3 4 5，与直接列举 1 2 3 4 5 等价。",
    "src": "2-25"
  },
  {
    "id": 112,
    "type": "judge",
    "exam": "exam2",
    "stem": "break强行退出循环，然后执行循环后面的代码。",
    "answer": "正确",
    "explanation": "正确。break 用于立即退出整个循环，继续执行循环后面的语句；continue 只是跳过本次循环剩余语句。",
    "src": "2-30"
  },
  {
    "id": 113,
    "type": "judge",
    "exam": "exam2",
    "stem": "命令ls -d /etc/y*[!.conf]在/etc目录下查找以.conf结尾的文件。",
    "answer": "错误",
    "explanation": "错误。y*[!.conf] 表示以 y 开头且最后一个字符不是「.conf」中某个字符的文件名（[!...] 表示不在集合中），并不能查找以 .conf 结尾的文件。",
    "src": "2-31"
  },
  {
    "id": 114,
    "type": "fill",
    "exam": "exam2",
    "stem": "在RAID级别中，RAID0、RAID1至少需要{0}块磁盘。",
    "blanks": [
      {
        "accept": [
          "2"
        ]
      }
    ],
    "explanation": "2。RAID0（条带化）至少需要 2 块磁盘；RAID1（镜像）也至少需要 2 块磁盘。",
    "src": "2-33"
  },
  {
    "id": 115,
    "type": "fill",
    "exam": "exam2",
    "stem": "将磁盘/dev/sdb挂载到/mnt/dir-b目录使用命令{0}",
    "blanks": [
      {
        "accept": [
          "mount /dev/sdb /mnt/dir-b"
        ]
      }
    ],
    "explanation": "mount /dev/sdb /mnt/dir-b。mount 命令格式为 mount 设备文件 挂载点，把 /dev/sdb 挂载到 /mnt/dir-b。",
    "src": "2-34"
  },
  {
    "id": 116,
    "type": "fill",
    "exam": "exam2",
    "stem": "Linux常用的软件包管理工具为{0}和YUM。（填写大写字母）",
    "blanks": [
      {
        "accept": [
          "RPM"
        ]
      }
    ],
    "explanation": "RPM。Linux（CentOS/RHEL 系列）常用软件包管理工具是 RPM 和 YUM，题目要求大写字母填 RPM。",
    "src": "2-35"
  },
  {
    "id": 117,
    "type": "fill",
    "exam": "exam2",
    "stem": "{0}命令用于将磁盘分区初始化为物理卷。",
    "blanks": [
      {
        "accept": [
          "pvcreate"
        ]
      }
    ],
    "explanation": "pvcreate。pvcreate 命令把磁盘分区或整个磁盘初始化为物理卷（PV），供 LVM 使用。",
    "src": "2-36"
  },
  {
    "id": 118,
    "type": "fill",
    "exam": "exam2",
    "stem": "在vi编辑环境下，使用{0}键可以转换为命令模式(填写大写英文字母)。",
    "blanks": [
      {
        "accept": [
          "ESC"
        ]
      }
    ],
    "explanation": "ESC。vi 中在插入模式按 Esc 键回到命令模式，再输入 : 进入底行模式。",
    "src": "2-37"
  },
  {
    "id": 119,
    "type": "fill",
    "exam": "exam2",
    "stem": "结束后台进程的命令是{0}。",
    "blanks": [
      {
        "accept": [
          "kill"
        ]
      }
    ],
    "explanation": "kill。kill 命令通过进程号（PID）向进程发送信号，默认终止进程；后台进程可用 kill %作业号 结束。",
    "src": "2-38"
  },
  {
    "id": 120,
    "type": "fill",
    "exam": "exam2",
    "stem": "CentOS7默认的Shell是{0}。",
    "blanks": [
      {
        "accept": [
          "bash"
        ]
      }
    ],
    "explanation": "bash。CentOS 7 默认的 Shell 是 bash（Bourne Again Shell），用户登录后的默认 Shell 记录在 /etc/passwd 中。",
    "src": "2-40"
  },
  {
    "id": 121,
    "type": "fill",
    "exam": "exam2",
    "stem": "Shell中实现所见即所得的是{0}引号，先执行再保存结果的是{1}",
    "blanks": [
      {
        "accept": [
          "单引号"
        ]
      },
      {
        "accept": [
          "反引号",
          "`"
        ]
      }
    ],
    "explanation": "单引号；反引号。单引号内的字符原样输出（所见即所得），不进行变量替换；反引号（`命令`）会先执行命令并用输出结果替换。",
    "src": "2-41"
  },
  {
    "id": 122,
    "type": "fill",
    "exam": "exam2",
    "stem": "自动补齐的快捷键是{0}(写键盘键名，全小写)。",
    "blanks": [
      {
        "accept": [
          "tab"
        ]
      }
    ],
    "explanation": "tab。按 Tab 键可自动补齐命令、目录和文件名。",
    "src": "2-43"
  },
  {
    "id": 123,
    "type": "fill",
    "exam": "exam2",
    "stem": "符号>是{0}重定向，符号<是{1}重定向。",
    "blanks": [
      {
        "accept": [
          "输出"
        ]
      },
      {
        "accept": [
          "输入"
        ]
      }
    ],
    "explanation": "输出；输入。> 是输出重定向（把命令输出写入文件），< 是输入重定向（从文件读取输入）。",
    "src": "2-45"
  },
  {
    "id": 124,
    "type": "single",
    "exam": "exam2",
    "stem": "（）命令是在vi编辑器中执行存盘退出。",
    "options": [
      ":WQ",
      "ZZ",
      ":q!",
      ":q"
    ],
    "answer": "B",
    "explanation": "正确答案 B。在命令模式下输入 ZZ 可保存并退出 vi；:wq 也是保存退出（选项 :WQ 大小写不对，不是标准命令）；:q! 强制退出不保存；:q 退出但不保存。",
    "src": "2b-4"
  },
  {
    "id": 125,
    "type": "single",
    "exam": "exam2",
    "stem": "下列哪一项不是Shell提供的连接符。",
    "options": [
      ":",
      ";",
      "||",
      "&&"
    ],
    "answer": "A",
    "explanation": "正确答案 A。Shell 连接符有 ;（顺序执行）、&&（逻辑与，前面成功才执行后面）、||（逻辑或，前面失败才执行后面）；: 是 Shell 的内建命令（空操作，相当于 true），不是连接符。",
    "src": "2b-7"
  },
  {
    "id": 126,
    "type": "single",
    "exam": "exam2",
    "stem": "下列哪一项不是Shell的循环结构。",
    "options": [
      "case",
      "for",
      "do...while",
      "while"
    ],
    "answer": "C",
    "explanation": "正确答案 C。Shell 的循环结构是 for、while、until；do...while 是 C 语言等语言的循环写法，Shell 没有这种结构。注意 case 是分支结构（不是循环），但本题按标准答案选 C。",
    "src": "2b-10"
  },
  {
    "id": 127,
    "type": "single",
    "exam": "exam2",
    "stem": "下列哪一项不是Shell提供的环境变量。",
    "options": [
      "HOME",
      "PWD",
      "NAME",
      "PATH"
    ],
    "answer": "C",
    "explanation": "正确答案 C。HOME（用户主目录）、PWD（当前工作目录）、PATH（命令搜索路径）都是 Shell 环境变量；NAME 不是 Shell 预定义的环境变量。",
    "src": "2b-11"
  },
  {
    "id": 128,
    "type": "single",
    "exam": "exam2",
    "stem": "下列哪一个选项是定义bash环境的用户文件?",
    "options": [
      "bashrc & bash_profile",
      ".bashrc & .bash_profile",
      "bash & .bashrc",
      "bashrc & .bash_conf"
    ],
    "answer": "B",
    "explanation": "正确答案 B。用户主目录下的 .bashrc 和 .bash_profile 是 bash 的用户级环境配置文件（以点开头的隐藏文件）；A 缺少前导点，C、D 文件名不正确。",
    "src": "2b-12"
  },
  {
    "id": 129,
    "type": "single",
    "exam": "exam2",
    "stem": "下列选项中，哪一个命令可以显示出当前登录的Shell包括子Shell。",
    "options": [
      "ps | grep sh",
      "/bin/bash",
      "echo $SHELL",
      "echo /bin/bash"
    ],
    "answer": "A",
    "explanation": "正确答案 A。ps 列出进程，通过管道 | 交给 grep sh 过滤，可显示当前登录的 Shell 及其子 Shell 进程；echo $SHELL 只显示默认登录 Shell，/bin/bash 是启动 bash。",
    "src": "2b-13"
  },
  {
    "id": 130,
    "type": "single",
    "exam": "exam2",
    "stem": "下列选项中，哪一项明显不是Shell的合法判断结构。",
    "options": [
      "if expression then fi;",
      "if expression do done;",
      "if expression then else fi;",
      "if expression ; then fi;"
    ],
    "answer": "B",
    "explanation": "正确答案 B。Shell 的 if 结构使用 then…fi（如 if 条件; then 命令; fi），do…done 是循环结构的关键字，if 语句中出现 do…done 明显不合法。",
    "src": "2b-15"
  },
  {
    "id": 131,
    "type": "judge",
    "exam": "exam2",
    "stem": "ps、top、kill命令都可管理进程，并查看进程的信息。",
    "answer": "错误",
    "explanation": "错误。ps、top 用于查看进程信息，kill 用于向进程发送信号（终止进程），能管理进程但不能查看进程信息，不能说三个命令都能管理并查看。",
    "src": "2b-18"
  },
  {
    "id": 132,
    "type": "judge",
    "exam": "exam2",
    "stem": "Vi编辑器的三种工作模式间可直接相互切换。",
    "answer": "错误",
    "explanation": "错误。Vi 的三种模式不能任意直接切换：插入模式需先按 Esc 回到命令模式，再输入 : 进入底行模式；底行模式执行完也回到命令模式。",
    "src": "2b-21"
  },
  {
    "id": 133,
    "type": "judge",
    "exam": "exam2",
    "stem": "until循环只有在条件不成立时才执行。",
    "answer": "正确",
    "explanation": "正确。until 循环与 while 相反：条件为假（不成立）时执行循环体，条件为真时退出循环。",
    "src": "2b-23"
  },
  {
    "id": 134,
    "type": "judge",
    "exam": "exam2",
    "stem": "双引号可以屏蔽Shell元字符的功能。",
    "answer": "错误",
    "explanation": "错误。单引号可以屏蔽所有 Shell 元字符；双引号只屏蔽部分元字符（$、反引号、\\ 等仍会被解释），不能完全屏蔽。",
    "src": "2b-26"
  },
  {
    "id": 135,
    "type": "judge",
    "exam": "exam2",
    "stem": "Shell是一个命令解释器，不可以用来编程。",
    "answer": "错误",
    "explanation": "错误。Shell 既是命令解释器，也是一种脚本编程语言，可以编写 Shell 脚本实现编程。",
    "src": "2b-28"
  },
  {
    "id": 136,
    "type": "judge",
    "exam": "exam2",
    "stem": "在Shell下，一次只能输入并执行一个命令。",
    "answer": "错误",
    "explanation": "错误。Shell 支持用 ;、&&、|| 等连接符在一行输入多个命令，也可以执行脚本中的多条命令。",
    "src": "2b-29"
  },
  {
    "id": 137,
    "type": "judge",
    "exam": "exam2",
    "stem": "使用\";\"连接符间隔的命令，会按照先后次序依次执行。",
    "answer": "正确",
    "explanation": "正确。; 是顺序连接符，按先后次序依次执行各条命令（前一条无论成功失败都会继续执行后面的命令）。",
    "src": "2b-30"
  },
  {
    "id": 138,
    "type": "fill",
    "exam": "exam2",
    "stem": "磁盘阵列的英文简写（大写字母）是{0}",
    "blanks": [
      {
        "accept": [
          "RAID"
        ]
      }
    ],
    "explanation": "RAID。磁盘阵列（Redundant Array of Independent Disks）的英文简写是 RAID。",
    "src": "2b-36"
  },
  {
    "id": 139,
    "type": "fill",
    "exam": "exam2",
    "stem": "在用vi编辑文件时，将文件内容存入test.txt文件中，应在命令模式下键入{0}。",
    "blanks": [
      {
        "accept": [
          "w test.txt",
          ":w test.txt",
          "：w test.txt",
          "： w test.txt",
          ": w test.txt"
        ]
      }
    ],
    "explanation": ":w test.txt（也可写作 w test.txt）。在命令模式下输入 :w test.txt 并回车，把当前编辑的内容写入 test.txt 文件。",
    "src": "2b-37"
  },
  {
    "id": 140,
    "type": "fill",
    "exam": "exam2",
    "stem": "记录当前的目录路径的环境变量是(填大写字母){0}",
    "blanks": [
      {
        "accept": [
          "PWD"
        ]
      }
    ],
    "explanation": "PWD。PWD 环境变量记录当前工作目录的路径（大写）；小写 pwd 是显示当前目录的命令。",
    "src": "2b-40"
  },
  {
    "id": 141,
    "type": "fill",
    "exam": "exam2",
    "stem": "取消在Shell中定义的变量使用{0}命令。",
    "blanks": [
      {
        "accept": [
          "unset"
        ]
      }
    ],
    "explanation": "unset。unset 变量名 可以取消（删除）Shell 中定义的变量，例如 unset testvar。",
    "src": "2b-41"
  },
  {
    "id": 142,
    "type": "fill",
    "exam": "exam2",
    "stem": "awk定义的两个特殊模式是{0}和{1}。",
    "blanks": [
      {
        "accept": [
          "BEGIN"
        ]
      },
      {
        "accept": [
          "END"
        ]
      }
    ],
    "explanation": "BEGIN；END。awk 的 BEGIN 模式在处理输入数据之前执行，END 模式在处理完所有输入数据之后执行。",
    "src": "2b-42"
  },
  {
    "id": 143,
    "type": "fill",
    "exam": "exam2",
    "stem": "执行命令# NAME=Tom，NAME属于{0}变量。",
    "blanks": [
      {
        "accept": [
          "用户自定义",
          "本地",
          "用户自定义变量",
          "本地变量",
          "用户自定义（本地）",
          "用户自定义(本地)"
        ]
      }
    ],
    "explanation": "用户自定义（本地）变量。NAME=Tom 定义的是当前 Shell 的本地变量（用户自定义变量），只有用 export 导出后才是环境变量。",
    "src": "2b-43"
  },
  {
    "id": 144,
    "type": "single",
    "exam": "exam1",
    "stem": "Linux操作系统的创始人和主要设计者是（ ）。",
    "options": [
      "Redhat Linux",
      "Linus Torvalds",
      "赫尔辛基大学",
      "AT&T Bell实验室"
    ],
    "answer": "B",
    "explanation": "正确答案 B。Linux 内核由芬兰赫尔辛基大学的 Linus Torvalds 于 1991 年创建并发布；Red Hat 是 Linux 发行版，AT&T Bell 实验室是 UNIX 的发源地。",
    "src": "1b-2"
  },
  {
    "id": 145,
    "type": "single",
    "exam": "exam1",
    "stem": "Linux历经多年发展，到如今已发展出了许多版本，下面哪个版本的Linux系统是中国用户使用最多的版本？",
    "options": [
      "Fedora",
      "Red Hat",
      "CentOS",
      "Ubuntu"
    ],
    "answer": "C",
    "explanation": "正确答案 C。CentOS 基于 Red Hat Enterprise Linux 源码重新编译，免费且稳定，是国内服务器和教学环境中使用最多的 Linux 发行版之一。",
    "src": "1b-3"
  },
  {
    "id": 146,
    "type": "single",
    "exam": "exam1",
    "stem": "下面哪条命令可把./dir1目录(包括它的所有子目录)内容复制到./dir2中（ ）。",
    "options": [
      "cp -d ./dir1/* ./dir2",
      "cp -i ./dir1/* ./dir2",
      "cp -r ./dir1/* ./dir2",
      "cp -P ./dir1/* ./dir2"
    ],
    "answer": "C",
    "explanation": "正确答案 C。cp -r（或 -R）递归复制目录及其子目录；-d 保留链接，-i 覆盖前询问，-P 保留链接不跟随。",
    "src": "1b-5"
  },
  {
    "id": 147,
    "type": "single",
    "exam": "exam1",
    "stem": "为了达到使文件的所有者有读(r)和写(w)的许可，而其他用户只能进行只读访问，在设置文件的许可值时，应当设为（ ）。",
    "options": [
      "655",
      "744",
      "644",
      "566"
    ],
    "answer": "C",
    "explanation": "正确答案 C。所有者 rw- = 6，所属组 r-- = 4，其他用户 r-- = 4，即 644。",
    "src": "1b-6"
  },
  {
    "id": 148,
    "type": "single",
    "exam": "exam1",
    "stem": "某文件的组外成员的权限为只读；所有者有全部权限；组内的权限为读与写，则该文件的权限为（ ）。",
    "options": [
      "476",
      "467",
      "764",
      "674"
    ],
    "answer": "C",
    "explanation": "正确答案 C。所有者全部权限 rwx = 7，所属组读与写 rw- = 6，组外只读 r-- = 4，即 764。",
    "src": "1b-8"
  },
  {
    "id": 149,
    "type": "single",
    "exam": "exam1",
    "stem": "字符设备文件类型的标志是（ ）。",
    "options": [
      "p",
      "c",
      "l",
      "s"
    ],
    "answer": "B",
    "explanation": "正确答案 B。ls -l 第一列：c 表示字符设备文件，b 块设备，l 符号链接，p 命名管道，s 套接字，- 普通文件，d 目录。",
    "src": "1b-9"
  },
  {
    "id": 150,
    "type": "single",
    "exam": "exam1",
    "stem": "存放用户帐号的文件是（ ）。",
    "options": [
      "gshadow",
      "group",
      "shadow",
      "passwd"
    ],
    "answer": "D",
    "explanation": "正确答案 D。/etc/passwd 存放用户账号信息（用户名、UID、GID、主目录、登录 Shell）；/etc/shadow 存放加密口令；/etc/group 存放组信息；/etc/gshadow 存放组口令。",
    "src": "1b-10"
  },
  {
    "id": 151,
    "type": "single",
    "exam": "exam1",
    "stem": "改变文件所有者的命令为（ ）。",
    "options": [
      "touch",
      "chmod",
      "cat",
      "chown"
    ],
    "answer": "D",
    "explanation": "正确答案 D。chown 修改文件所有者（也可用 chown 用户:组 同时改组）；chmod 改权限，touch 更新时间戳，cat 查看文件内容。",
    "src": "1b-14"
  },
  {
    "id": 152,
    "type": "judge",
    "exam": "exam1",
    "stem": "Linux操作系统是一个单用户、多线程、多CPU，采用分时复用机制的操作系统。",
    "answer": "错误",
    "explanation": "错误。Linux 是多用户、多任务、支持多线程和多 CPU 的操作系统，不是单用户系统。",
    "src": "1b-17"
  },
  {
    "id": 153,
    "type": "judge",
    "exam": "exam1",
    "stem": "日常生活中，人们使用的智能手机、车载电脑、智能电视、机顶盒等都会使用Linux操作系统。",
    "answer": "正确",
    "explanation": "正确。Android 基于 Linux 内核，车载电脑、智能电视、机顶盒等嵌入式设备也大量使用 Linux。",
    "src": "1b-19"
  },
  {
    "id": 154,
    "type": "fill",
    "exam": "exam1",
    "stem": "Linux操作系统因其强大的功能和良好的稳定性，逐渐被应用到了人类社会的诸多领域，目前，Linux的应用领域主要包括：{0}领域、{1}领域和{2}领域。",
    "blanks": [
      {
        "accept": [
          "服务器",
          "服务器领域"
        ]
      },
      {
        "accept": [
          "嵌入式",
          "嵌入式领域",
          "桌面",
          "桌面领域",
          "个人桌面",
          "个人桌面领域"
        ]
      },
      {
        "accept": [
          "桌面",
          "桌面领域",
          "嵌入式",
          "嵌入式领域",
          "个人桌面",
          "个人桌面领域"
        ]
      }
    ],
    "explanation": "服务器、嵌入式、桌面。Linux 应用领域主要包括服务器领域、嵌入式领域和桌面（个人桌面）领域。",
    "src": "1b-21"
  },
  {
    "id": 155,
    "type": "fill",
    "exam": "exam1",
    "stem": "Linux操作系统的核心程序由芬兰赫尔辛基大学的一名学生{0}编写的(只填写姓名第一个单词)。",
    "blanks": [
      {
        "accept": [
          "Linus",
          "linus"
        ]
      }
    ],
    "explanation": "Linus。Linux 内核由 Linus Torvalds 于 1991 年编写，题中只要求填姓名第一个单词 Linus。",
    "src": "1b-22"
  },
  {
    "id": 156,
    "type": "fill",
    "exam": "exam1",
    "stem": "文件压缩的命令主要有{0}和gzip；对文件备份的命令主要有{1}。",
    "blanks": [
      {
        "accept": [
          "bzip2",
          "zip",
          "bzip"
        ]
      },
      {
        "accept": [
          "tar"
        ]
      }
    ],
    "explanation": "bzip2、tar。Linux 常用压缩命令有 bzip2 和 gzip（zip 也可）；文件备份/归档常用 tar。",
    "src": "1b-24"
  },
  {
    "id": 157,
    "type": "fill",
    "exam": "exam1",
    "stem": "{0}文件，其中存放关于账户相关的信息，{1}文件，其中存放用户组相关的信息资料(目录也要写上)。",
    "blanks": [
      {
        "accept": [
          "/etc/passwd",
          "etc/passwd"
        ]
      },
      {
        "accept": [
          "/etc/group",
          "etc/group"
        ]
      }
    ],
    "explanation": "/etc/passwd、/etc/group。用户账号信息存放在 /etc/passwd；用户组信息存放在 /etc/group。",
    "src": "1b-25"
  },
  {
    "id": 158,
    "type": "fill",
    "exam": "exam1",
    "stem": "{0}命令可打印当前路径下所有文件的文件名。",
    "blanks": [
      {
        "accept": [
          "echo *",
          "echo*"
        ]
      }
    ],
    "explanation": "echo *。Shell 会把通配符 * 展开为当前目录下所有文件名，再由 echo 输出；ls 也能列出文件名，但题目此处考的是通配符展开。",
    "src": "1b-26"
  },
  {
    "id": 159,
    "type": "fill",
    "exam": "exam1",
    "stem": "在使用su命令切换用户时，由普通用户切换到目标用户，需要输入{0}用户的密码，由root用户切换到其它用户时，可以不输入密码。",
    "blanks": [
      {
        "accept": [
          "目标",
          "目标用户"
        ]
      }
    ],
    "explanation": "目标。su 从普通用户切换到目标用户时需要输入目标用户的密码；root 切换到其他用户不需要密码。",
    "src": "1b-29"
  },
  {
    "id": 160,
    "type": "short",
    "exam": "exam1",
    "stem": "查看/root/file文件的最后10行使用{0}命令。\n显示当前工作目录的绝对路径使用{1}命令。\n不论当前处于哪个子目录中，使用{2}命令可以直接回到用户的家目录。\n递归显示当前目录中文件和子目录使用{3}命令。\n分页显示文件内容并可以前后翻页使用{4}命令。",
    "blanks": [
      {
        "accept": [
          "tail -10 /root/file",
          "tail -n 10 /root/file",
          "tail /root/file",
          "tail -10/root/file"
        ]
      },
      {
        "accept": [
          "pwd"
        ]
      },
      {
        "accept": [
          "cd",
          "cd ~",
          "cd~"
        ]
      },
      {
        "accept": [
          "ls -R",
          "ls -r",
          "ls -R .",
          "find"
        ]
      },
      {
        "accept": [
          "less"
        ]
      }
    ],
    "explanation": "① tail -10 /root/file ② pwd ③ cd ④ ls -R ⑤ less。tail 查看文件末尾；pwd 显示当前目录绝对路径；cd 不带参数回到用户主目录；ls -R 递归列出目录；less 可分页前后翻看文件内容。",
    "src": "1b-31"
  },
  {
    "id": 161,
    "type": "short",
    "exam": "exam1",
    "stem": "新建用户usr1，指定其用户ID为666，工作目录为/home/usr1，所属组为group1，登陆shell为/bin/bash。应输入命令{0} -g group1 {1}。",
    "blanks": [
      {
        "accept": [
          "useradd -u 666 -d /home/usr1 -s /bin/bash"
        ]
      },
      {
        "accept": [
          "usr1"
        ]
      }
    ],
    "explanation": "useradd -u 666 -d /home/usr1 -s /bin/bash -g group1 usr1。useradd 新建用户；-u 指定 UID，-d 指定主目录，-s 指定登录 Shell，-g 指定所属组，最后是用户名。",
    "src": "1b-32"
  }
];
