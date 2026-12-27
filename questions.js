// Linux 期末考试复习题库
// 题目来源：考试截图 1-32 题
// type: single 单选 | multiple 多选 | judge 判断 | fill 填空 | short 简答
// 题干中的 {0}、{1}… 表示需要填写的空

const QUESTIONS = [
  // ===== 单选题 =====
  {
    id: 1,
    type: 'single',
    stem: 'Linux内核遵守的是下面哪一种许可条款？',
    options: ['GDP', 'GDK', 'GNU', 'GPL'],
    answer: 'D',
    explanation: "正确答案 D。Linux 内核采用 GPL（GNU 通用公共许可证）发布，GPL 要求分发时附带源代码。GNU 是自由软件项目/操作系统名称，GDP、GDK 都不是许可协议。"
  },
  {
    id: 2,
    type: 'single',
    stem: '下面哪个选项不是Linux服务器可提供的服务。',
    options: ['XShell', 'SFTP', 'Web', 'SSH'],
    answer: 'A',
    explanation: "正确答案 A。XShell 是 Windows 下的 SSH 终端客户端软件，属于用户端工具；SSH（远程登录）、SFTP（文件传输）、Web（HTTP 服务）都可以由 Linux 服务器对外提供。"
  },
  {
    id: 3,
    type: 'single',
    stem: 'Linux操作系统自诞生至今，有数十万的程序开发人员参与到了它的开发与完善中，如今Linux已发展成为是一个成熟、稳定的操作系统。从以下选项中选出关于Linux特点描述完全正确的一项。',
    options: ['多用户、多线程、多CPU', '多用户、多线程、单CPU', '单用户、单线程、多任务', '单用户、多线程、多CPU'],
    answer: 'A',
    explanation: "正确答案 A。Linux 是多用户、多任务、多线程并支持多 CPU（SMP）的操作系统。B 错在\"单 CPU\"，C、D 错在\"单用户\"。"
  },
  {
    id: 4,
    type: 'single',
    stem: '根据文件路径来改变文件权限使用系统调用是（ ）。',
    options: ['fchown', 'chmod', 'fchmod', 'chown'],
    answer: 'B',
    explanation: "正确答案 B。chmod 按文件路径修改权限；fchmod 按已打开的文件描述符修改权限；chown 按路径修改所有者，fchown 按描述符修改所有者。题目问\"根据文件路径改变文件权限\"，选 chmod。"
  },
  {
    id: 5,
    type: 'single',
    stem: '若一个文件的权限为rwxrw-r-x，问文件所有者、所属组用户和其他用户分别能否删除该文件。',
    options: [
      '文件所有者、所属组用户可以，其他用户不能',
      '无法判断',
      '文件所有者和其他用户可以，文件所属组用户不能',
      '文件所有者可以，文件所属组用户、其他用户不能'
    ],
    answer: 'A',
    explanation: "正确答案 A。rwxrw-r-x 表示所有者 rwx（有写权限）、所属组 rw-（有写权限）、其他 r-x（无写权限）。按题目以文件权限判断，只有所有者与所属组能删除，其他用户不能。注意：实际删除文件还取决于所在目录的写权限，本题按考试惯例以文件权限作答。"
  },
  {
    id: 6,
    type: 'single',
    stem: '系统中有用户user1和user2，同属于users组。在user1用户目录下有一文件file1，它拥有644的权限，如果user2用户想修改user1用户目录下的file1文件，应拥有（ ）权限。',
    options: ['744', '664', '746', '646'],
    answer: 'B',
    explanation: "正确答案 B。file1 原权限 644：所有者 rw-、组 r--、其他 r--。user2 与 user1 同属 users 组，对文件身份是\"所属组用户\"，要修改文件需组写权限，组权限改为 rw-，即 664。"
  },
  {
    id: 7,
    type: 'single',
    stem: '在Linux中，下面哪一条命令可更改普通用户为超级用户（ ）。',
    options: ['tar', 'passwd', 'super', 'su'],
    answer: 'D',
    explanation: "正确答案 D。su 用于切换用户身份，普通用户执行 su 并输入 root 密码即可切换到超级用户；passwd 修改密码，tar 打包，super 不是命令。"
  },
  {
    id: 8,
    type: 'single',
    stem: '假设当前有两个用户组group1、group2，有三名用户usr1、usr2、usr3，其中usr1、usr2属于用户组group1，usr3属于用户组group2。假设用户usr1使用"touch file"命令创建了一个文件file，并将该文件的权限设置为654。找出以下关于用户与文件的说法中错误的一项。',
    options: [
      'usr1、usr3对文件file有读权限',
      'usr1、usr3对文件file有写权限',
      'usr2对文件file有执行权限',
      'usr1、usr2、usr3对文件file有读权限'
    ],
    answer: 'B',
    explanation: "正确答案 B。654 = 所有者 rw-（usr1）、所属组 r-x（group1，含 usr2）、其他 r--（usr3）。usr3 属于其他用户，只有读权限没有写权限，所以 B 错误；A、C、D 的说法都正确。"
  },
  {
    id: 9,
    type: 'single',
    stem: '一个文件的权限-rw-rw-r--，这个文件所有者的权限是（ ）。',
    options: ['read-write-execute', 'write', 'read-only', 'read-write'],
    answer: 'D',
    explanation: "正确答案 D。-rw-rw-r-- 三段依次为所有者 rw-、所属组 rw-、其他 r--，所有者的权限是 read-write。"
  },
  {
    id: 10,
    type: 'single',
    stem: '利用（ ）命令，可以把一大堆的文件和目录打包成一个文件，这对于备份文件或将几个文件组合成为一个文件以便于网络传输时非常有用的。',
    options: ['tar', 'gzip', 'cd', 'ls'],
    answer: 'A',
    explanation: "正确答案 A。tar 用于把文件和目录打包成一个文件（如 tar -cvf）；gzip 压缩文件；cd 切换目录；ls 列出文件。"
  },
  {
    id: 11,
    type: 'single',
    stem: '如果想列出当前目录以及子目录下所有扩展名为.txt的文件，那么可以使用的命令是（ ）。',
    options: ['find -.txt', 'find -name *.txt', 'ls -d .txt', 'ls *.txt'],
    answer: 'B',
    explanation: "正确答案 B。find 可递归查找子目录，-name 按文件名匹配，实际写法常为 find . -name \"*.txt\"（考试选项简化了写法）；ls 只列当前目录，不能递归。"
  },
  {
    id: 12,
    type: 'single',
    stem: '下面各选项中关于用户切换命令su和sudo的说法，正确的是。',
    options: [
      'su和sudo都用于切换用户身份，相比之下，sudo命令更加安全。',
      '使用su命令切换用户时需要知道当前用户的密码。',
      '使用sudo命令切换用户时需要知道待切换用户的密码。',
      '即便当前用户为root用户，切换用户时也必须输入用户密码'
    ],
    answer: 'A',
    explanation: "正确答案 A。su 与 sudo 都用于切换用户身份；sudo 只需输入当前用户密码并按配置授权，相对更安全。B 错：su 需要目标用户的密码；C 错：sudo 需要当前用户密码；D 错：root 切换用户通常不需要输入密码。"
  },
  {
    id: 13,
    type: 'single',
    stem: '在Linux中，系统管理员(root)状态下的提示符是（ ）。',
    options: ['%', '$', '#', '>'],
    answer: 'C',
    explanation: "正确答案 C。root 用户提示符为 #，普通用户为 $；% 常见于 csh，> 是重定向符号。"
  },
  {
    id: 14,
    type: 'single',
    stem: '文件exer1的访问权限为rw-r--r--，现要增加所有用户的执行权限和同组用户的写权限，下列命令正确的是（ ）。',
    options: ['chmod a+x g+w exer1', 'chmod o+x exer1', 'hmod g+w exer1', 'chmod 765 exer1'],
    answer: 'A',
    explanation: "正确答案 A。原权限 rw-r--r--（644）。a+x 给所有用户加执行权限，g+w 给同组用户加写权限，结果为 rwxrwxr-x（775）；chmod 775 exer1 也等价。"
  },
  {
    id: 15,
    type: 'single',
    stem: '已知某用户stud1，其用户目录为/home/stud1。分页显示当前目录下的所有文件的文件或目录名、用户组、用户、文件大小、文件或目录权限、文件创建时间等信息的命令是（ ）。',
    options: ['more ls -al', 'ls -al | more', 'more -al ls', 'more < ls -al'],
    answer: 'B',
    explanation: "正确答案 B。ls -al 以长格式列出当前目录所有文件（含隐藏文件）的权限、所有者、所属组、大小、时间等；管道 | 把输出交给 more 分页显示。"
  },
  // ===== 多选题 =====
  {
    id: 16,
    type: 'multiple',
    stem: '属于多用户多任务的操作系统是',
    options: ['Linux', 'Dos', 'UNIX', 'Windows'],
    answers: ['A', 'C', 'D'],
    explanation: "正确答案 ACD。Linux、UNIX、Windows 都是多用户多任务操作系统；DOS 是单用户单任务。"
  },
  // ===== 判断题 =====
  {
    id: 17,
    type: 'judge',
    stem: 'POSIX标准的初衷是提高Unix环境下应用程序的可移植性，保证应用程序的源码可以移植到多种操作系统上并正常运行。',
    answer: '正确',
    explanation: "正确。POSIX 为类 UNIX 系统定义统一的接口标准，目的是提高应用程序的可移植性，让源码可以在多种操作系统上编译运行。"
  },
  {
    id: 18,
    type: 'judge',
    stem: '实际上，在如今的Linux操作系统中，林纳斯·托瓦兹编写的代码在Linux源码中只占据一小部分。',
    answer: '正确',
    explanation: "正确。如今的 Linux 由全球大量开发者共同维护，Linus 本人编写的代码只占很小一部分。"
  },
  {
    id: 19,
    type: 'judge',
    stem: '在Linux系统中，所有文件的路径都从根目录开始。',
    answer: '正确',
    explanation: "正确。Linux 采用单一的树状目录结构，根目录 / 是顶点，绝对路径都从 / 开始。"
  },
  {
    id: 20,
    type: 'judge',
    stem: 'Linux是一种开放源代码、可自由传播的计算机操作系统，其目的是建立不受任何商品化软件版权制约、全世界都能自由使用的类UNIX系统。',
    answer: '正确',
    explanation: "正确。Linux 是开放源代码、可自由传播的类 UNIX 操作系统，其目的正是建立不受商业软件版权制约、可自由使用的系统。"
  },
  // ===== 填空题 =====
  {
    id: 21,
    type: 'fill',
    stem: '主引导记录MBR中包含一个实现引导加载功能的程序——{0} Loader。',
    blanks: [{ accept: ['Boot', 'boot'] }],
    explanation: "Boot。MBR（主引导记录）中包含引导加载程序 Boot Loader，负责加载操作系统内核。"
  },
  {
    id: 22,
    type: 'fill',
    stem: 'Linux系统中只有一个树状结构，{0}位于所有目录和文件的顶端，是唯一的根结点(填写汉字)。',
    blanks: [{ accept: ['根目录'] }],
    explanation: "根目录。/ 是目录树的唯一根节点，位于所有目录和文件顶端。"
  },
  {
    id: 23,
    type: 'fill',
    stem: '当Linux部署完成后，除了直接在服务器上进行操作，还可以通过网络进行远程连接访问。Linux中用于网络传输的协议为{0}；用于远程文件管理的协议为{1}(只填写小写字母)。',
    blanks: [
      { accept: ['ssh'], caseSensitive: true },
      { accept: ['sftp'], caseSensitive: true }
    ],
    explanation: "ssh；sftp。SSH 用于加密远程登录和网络传输，SFTP 用于远程文件管理。题目要求只填小写字母，所以写 ssh、sftp。"
  },
  {
    id: 24,
    type: 'fill',
    stem: '在Linux下有一文件列表内容如下：lrwxrwxrwx 1 hawkeye users 6 jul 18 09:41 nurse2→nurse1要完整显示如上文件类别信息，应该使用什么命令？{0}',
    blanks: [{ accept: ['ls -l'] }],
    explanation: "ls -l。长格式列出文件，可显示文件类型、权限、链接数、所有者、所属组、大小、时间等完整信息；示例中的 lrwxrwxrwx 就是长格式输出。"
  },
  {
    id: 25,
    type: 'fill',
    stem: '在Linux系统中，压缩文件后生成后缀为.gz文件的命令是{0}。',
    blanks: [{ accept: ['gzip'] }],
    explanation: "gzip。gzip 压缩文件生成 .gz 文件；bzip2 生成 .bz2，xz 生成 .xz。"
  },
  {
    id: 26,
    type: 'fill',
    stem: '使用su或sudo命令切换用户后，使用{0}命令可退出目标用户。',
    blanks: [{ accept: ['exit'] }],
    explanation: "exit。exit 退出当前 Shell（目标用户会话）；登录 Shell 也可以用 logout。"
  },
  {
    id: 27,
    type: 'fill',
    stem: '假设当前系统中有一个用户itheima，则删除该用户，且在同时删除用户相关文件的命令是：{0}。',
    blanks: [{ accept: ['userdel -r itheima', 'userdel --remove itheima'] }],
    explanation: "userdel -r itheima。-r 表示删除用户时一并删除其家目录和邮件等相关文件；不加 -r 只删账户。"
  },
  {
    id: 28,
    type: 'fill',
    stem: '一个文件的权限-rw-rw-r--，这个文件所有者的权限是{0}(填写小写英文字母的缩写)。',
    blanks: [{ accept: ['rw'] }],
    explanation: "rw。-rw-rw-r-- 的所有者权限段是 rw-，按要求写小写缩写 rw。"
  },
  {
    id: 29,
    type: 'fill',
    stem: '为了达到使文件的所有者有读(r)和写(w)的许可，而其他用户只能进行只读访问，在设置文件的许可值时，应当设为{0}。',
    blanks: [{ accept: ['644'] }],
    explanation: "644。所有者 rw- 为 6，组 r-- 为 4，其他 r-- 为 4，即 644。"
  },
  {
    id: 30,
    type: 'fill',
    stem: 'Linux是一个基于命令行的操作系统，Linux命令中的选项分为{0}和长选项。',
    blanks: [{ accept: ['短选项'] }],
    explanation: "短选项。Linux 命令选项分为短选项（单横线，如 -l）和长选项（双横线，如 --long）。"
  },
  // ===== 简答题 =====
  {
    id: 31,
    type: 'short',
    stem: '按照以下要求写出相应命令：\n新建一个组group1的命令是 {0}，新建一个系统组group2的命令是 {1}。\n将用户组group1的组名改为group_1的命令是 {2}。\n删除用户组group_1的命令是 {3}。\n修改用户组属性使用 {4} 命令。',
    blanks: [
      { accept: ['groupadd group1'] },
      { accept: ['groupadd -r group2', 'groupadd --system group2'] },
      { accept: ['groupmod -n group_1 group1', 'groupmod --new-name group_1 group1'] },
      { accept: ['groupdel group_1'] },
      { accept: ['groupmod'] }
    ],
    explanation: "① groupadd group1 ② groupadd -r group2（或 --system）③ groupmod -n group_1 group1 ④ groupdel group_1 ⑤ groupmod。groupadd 新建组；-r 创建系统组；groupmod -n 改组名；groupdel 删除组；groupmod 修改组属性。"
  },
  {
    id: 32,
    type: 'short',
    stem: '用于更新文件的时间标签使用 {0} 命令；\n将当前目录下的aaa目录中所有内容包括子目录复制到/bbb/ccc中使用 {1} 命令；\n统计/etc/passwd文件的行数使用 {2} 命令；在该文件中查找包含root的行使用 {3} 命令；{4} 命令可以借助关键字查找文件或目录，但功能比locate强大。',
    blanks: [
      { accept: ['touch'] },
      { accept: ['cp -r aaa /bbb/ccc', 'cp -R aaa /bbb/ccc', 'cp -r aaa/* /bbb/ccc', 'cp -r aaa/ /bbb/ccc'] },
      { accept: ['wc -l /etc/passwd'] },
      { accept: ['grep root /etc/passwd'] },
      { accept: ['find'] }
    ],
    explanation: "① touch ② cp -r aaa /bbb/ccc ③ wc -l /etc/passwd ④ grep root /etc/passwd ⑤ find。touch 更新时间标签；cp -r 递归复制目录；wc -l 统计行数；grep 按内容查找；find 按名称/属性查找文件，功能强于 locate。"
  },
  // ===== 第二套题：单选 1-15 =====
  {
    id: 33,
    type: 'single',
    stem: '以下哪个选项是属于进程的状态（ ）。',
    options: ['运行态、就绪态和睡眠态', '精确态、模糊态和随机态', '准备态、执行态和退出态', '手工态、自动态和自由态'],
    answer: 'A',
    explanation: "正确答案 A。进程的常见状态有运行态、就绪态、阻塞态（睡眠态）等；B、C、D 中的名称不是标准进程状态。"
  },
  {
    id: 34,
    type: 'single',
    stem: '以下关于Vi编辑器的各选项中，不正确的是。',
    options: [
      '在Vi编辑器中，可通过"Esc"从插入模式切换到底行模式',
      'Vi编辑器的底行模式和命令模式间无须切换',
      'Vi编辑器的工作模式有三种，分别为：命令模式、插入模式和底行模式',
      '在Vi编辑器中，插入模式和底行模式可以直接切换'
    ],
    answer: 'D',
    explanation: "正确答案 D。Vi 有三种工作模式：命令模式、插入模式、底行模式。插入模式不能直接切换到底行模式，需要先按 Esc 回到命令模式，再输入冒号进入底行模式。"
  },
  {
    id: 35,
    type: 'single',
    stem: '下列各选项中哪个选项不属于Vi编辑器的工作模式？',
    options: ['视图模式', '插入模式', '命令模式', '底行模式'],
    answer: 'A',
    explanation: "正确答案 A。Vi 的工作模式为命令模式、插入模式、底行模式，没有\"视图模式\"。"
  },
  {
    id: 36,
    type: 'single',
    stem: '在vi编辑器中的命令模式下，键入（ ）可在光标当前所在行下添加一新行。',
    options: ['a', 'o', 'A', 'i'],
    answer: 'B',
    explanation: "正确答案 B。命令模式下按 o 在当前行下方新开一行并进入插入模式；O 在当前行上方新开；i 在光标前插入；a 在光标后追加；A 在行尾追加。"
  },
  {
    id: 37,
    type: 'single',
    stem: '下列环境变量中，哪一项保存了bash的提示符？',
    options: ['$PWD', '$PS1', '$PS2', '$HOME'],
    answer: 'B',
    explanation: "正确答案 B。PS1 保存主命令提示符；PS2 是续行提示符；PWD 是当前工作目录；HOME 是用户家目录。"
  },
  {
    id: 38,
    type: 'single',
    stem: '关于重定向，下列描述中错误的是。',
    options: [
      '若将输出重定向到文件，可以使用>>符号进行追加',
      'Linux系统中的输入输出有标准输入、标准输出、标准错误三种',
      '输入重定向符号为>、输出重定向和错误重定向的符号为<',
      '重定向标准错误时，文件描述符不可省略'
    ],
    answer: 'C',
    explanation: "正确答案 C。Linux 标准输入/输出/错误分别为 stdin、stdout、stderr。输入重定向用 <，输出重定向用 >（追加重定向用 >>）；重定向标准错误需写文件描述符 2>，不可省略。C 把符号说反了。"
  },
  {
    id: 39,
    type: 'single',
    stem: '在bash中，快捷键【Ctrl+Z】的作用是什么？',
    options: ['将前台任务转入后台', '给当前文件加上.eof', '注销当前用户', '中止前台任务'],
    answer: 'A',
    explanation: "正确答案 A。Ctrl+Z 挂起（暂停）前台任务并转入后台；Ctrl+C 中止前台任务；Ctrl+D 结束输入/退出；Ctrl+R 搜索历史命令。"
  },
  {
    id: 40,
    type: 'single',
    stem: '下列选项中，哪一个文件可用于查看系统支持的Shell类型。',
    options: ['etc/bin/shells', './bin/sells', './user/bin/shells', './etc/shells'],
    answer: 'D',
    explanation: "正确答案 D。/etc/shells 文件列出系统支持的 Shell 类型；选项 D 写作 ./etc/shells（少了开头的 /），是四项中最接近正确路径的。"
  },
  {
    id: 41,
    type: 'single',
    stem: '有文件file包含如下几个字符串：abominable、abominate、anomie、atomize，则下列选项中，哪一个命令能将它们都匹配出来。',
    options: [
      "egrep 'a.omi(nabl|nat|z|)e' file;",
      "sed -v 'a.omi*' file;",
      "grep 'a.omi(nabl|nat|z|)' file;",
      "awk '/a.omi*' {print"
    ],
    answer: 'A',
    explanation: "正确答案 A。egrep 支持扩展正则。A 的 a.omi(nabl|nat|z|)e 可匹配 abominable（a.omi+nabl+e）、abominate（a.omi+nat+e）、anomie（a.omi+空+e）、atomize（a.omi+z+e）。B 的 sed -v 选项不存在；C 的 grep 基础正则不支持 | 和 ()；D 语法错误。"
  },
  {
    id: 42,
    type: 'single',
    stem: '下列哪一项命令可以列出当前目录下以字符a开头的文件。',
    options: ['ls | grep !a', 'ls | grep ?a', 'ls | grep *a', 'ls | grep ^a'],
    answer: 'D',
    explanation: "正确答案 D。正则中 ^ 表示行首，^a 匹配以 a 开头的行；!a、?a、*a 都不是正确的行首匹配写法。"
  },
  {
    id: 43,
    type: 'single',
    stem: '关于定义变量，下列哪一项是正确的。',
    options: ['set NAME="Tom"', 'NAME="Tom"', 'set $NAME="Tom"', 'NAME set="Tom"'],
    answer: 'B',
    explanation: "正确答案 B。Shell 定义变量的格式为 变量名=值，等号两边不能有空格，如 NAME=\"Tom\"；set 用于显示变量，不这样定义变量。"
  },
  {
    id: 44,
    type: 'single',
    stem: '下列符号中，哪一项是"并且"的意思。',
    options: ['||', '$$', '&&', '!'],
    answer: 'C',
    explanation: "正确答案 C。&& 表示逻辑与（并且），前一个命令成功才执行后一个；|| 表示逻辑或；$$ 是当前 Shell 的进程号；! 表示逻辑非。"
  },
  {
    id: 45,
    type: 'single',
    stem: '下列哪一项命令可以用于搜索文本？',
    options: ['sort', 'gzip', 'grep', 'find'],
    answer: 'C',
    explanation: "正确答案 C。grep 用于在文件或文本中搜索匹配的内容；sort 排序；gzip 压缩；find 按名称查找文件。"
  },
  {
    id: 46,
    type: 'single',
    stem: '在bash中，export的命令作用是什么？',
    options: [
      '在子Shell中运行命令',
      '在子Shell中使用命令历史记录',
      '为其他应用程序设置环境变量',
      '提供nfs分区给网络中的其他系统使用'
    ],
    answer: 'C',
    explanation: "正确答案 C。export 把变量导出为环境变量，供当前 Shell 及其子进程和其他应用程序使用；A、B 与 export 无关；D 是 NFS 服务。"
  },
  {
    id: 47,
    type: 'single',
    stem: '关于正则表达式，下列说法中正确的是。',
    options: [
      '正则表达式是Shell的内建命令',
      '元字符"+"表示可以匹配前导字符0次',
      '正则表达式包括基础正则表达式和扩展正则表达式两种',
      '元字符"."可以匹配任意单个字符'
    ],
    answer: 'C',
    explanation: "正确答案 C。正则表达式不是 Shell 内建命令，而是文本匹配规则；+ 在扩展正则中表示前导字符出现 1 次或多次（* 才是 0 次或多次）；正则分为基础正则（BRE）和扩展正则（ERE）两类。D 中 . 一般匹配除换行外的任意单个字符，表述不够严谨，故本题选 C。"
  },
  // ===== 第二套题：多选 16-17 =====
  {
    id: 48,
    type: 'multiple',
    stem: 'Linux中与进程管理相关的命令是',
    options: ['bg', 'kill', 'mv', 'jobs'],
    answers: ['A', 'B', 'D'],
    explanation: "正确答案 ABD。bg 将挂起任务放到后台运行；kill 终止进程；jobs 查看后台作业，都与进程管理相关。mv 是移动/重命名文件的命令。"
  },
  {
    id: 49,
    type: 'multiple',
    stem: '使用grep命令搜索/etc/passwd文件中有多少行包含"nologin"，则下列命令中正确的是。',
    options: [
      "grep 'nologin' -c /etc/passwd",
      "grep /etc/passwd -c 'nologin'",
      "grep -c /etc/paawd 'nologin'",
      "grep -c 'nologin' /etc/passwd"
    ],
    answers: ['A', 'D'],
    explanation: "正确答案 AD。grep -c 统计匹配行数，选项与模式顺序可以调整。A：grep 'nologin' -c /etc/passwd 正确；D：grep -c 'nologin' /etc/passwd 正确。B 把文件放在模式位置，错误；C 的路径 /etc/paawd 拼错。"
  },
  // ===== 第二套题：判断 18-32 =====
  {
    id: 50,
    type: 'judge',
    stem: '进程在获取CPU之前，必须先获取所需的所有资源。',
    answer: '正确',
    explanation: "正确。进程进入就绪态前已获得除 CPU 外的所有必要资源，等待 CPU 调度，因此获取 CPU 之前必须先获得所需资源。"
  },
  {
    id: 51,
    type: 'judge',
    stem: '一个硬盘最多能有1个扩展分区。',
    answer: '正确',
    explanation: "正确。一个硬盘最多只能有 1 个扩展分区。"
  },
  {
    id: 52,
    type: 'judge',
    stem: '一个硬盘最多能有3个主分区。',
    answer: '错误',
    explanation: "错误。一个硬盘最多可有 4 个主分区，不是 3 个。"
  },
  {
    id: 53,
    type: 'judge',
    stem: '一个硬盘最多能有4个主分区。',
    answer: '正确',
    explanation: "正确。一个硬盘最多可有 4 个主分区。"
  },
  {
    id: 54,
    type: 'judge',
    stem: '一个硬盘最多能有3个扩展分区。',
    answer: '错误',
    explanation: "错误。一个硬盘最多只能有 1 个扩展分区，不是 3 个。"
  },
  {
    id: 55,
    type: 'judge',
    stem: 'Shell的自动补齐功能只能补齐命令而不能自动补齐目录、文件。',
    answer: '错误',
    explanation: "错误。Tab 自动补齐既能补全命令，也能补全目录和文件名。"
  },
  {
    id: 56,
    type: 'judge',
    stem: '用户不能自定义环境变量。',
    answer: '错误',
    explanation: "错误。用户可以用 export 自定义环境变量，例如 export MYVAR=value。"
  },
  {
    id: 57,
    type: 'judge',
    stem: '输出重定向的符号为<。',
    answer: '错误',
    explanation: "错误。输出重定向符号是 >，< 是输入重定向。"
  },
  {
    id: 58,
    type: 'judge',
    stem: '可以使用快捷键【Ctrl+T】查找历史命令。',
    answer: '错误',
    explanation: "错误。查找历史命令的快捷键通常是 Ctrl+R，不是 Ctrl+T。"
  },
  {
    id: 59,
    type: 'judge',
    stem: 'Shell中的if判断结构以if开头，fi结尾。',
    answer: '正确',
    explanation: "正确。Shell 的 if 结构以 if 开头、fi 结尾。"
  },
  {
    id: 60,
    type: 'judge',
    stem: 'awk命令无法与正则表达式结合使用。',
    answer: '错误',
    explanation: "错误。awk 支持正则表达式，可用 /pattern/ 或 ~ 进行匹配。"
  },
  {
    id: 61,
    type: 'judge',
    stem: 'grep可以一次对多个文件进行搜索。',
    answer: '正确',
    explanation: "正确。grep 命令后可以跟多个文件名，一次搜索多个文件。"
  },
  {
    id: 62,
    type: 'judge',
    stem: '单引号可以穿插使用，即在一对单引号中插入另一对单引号。',
    answer: '错误',
    explanation: "错误。单引号内不能直接嵌套单引号，需要先结束再开始，或改用双引号/转义。"
  },
  {
    id: 63,
    type: 'judge',
    stem: 'Shell中的循环结构只有for与while。',
    answer: '错误',
    explanation: "错误。Shell 的循环结构有 for、while、until 三种。"
  },
  {
    id: 64,
    type: 'judge',
    stem: 'sed一次只能处理一个文本编辑任务。',
    answer: '错误',
    explanation: "错误。sed 可以用多个 -e 或多个编辑命令一次处理多个文本编辑任务。"
  },
  // ===== 第二套题：填空 33-45 =====
  {
    id: 65,
    type: 'fill',
    stem: '显示软件包vsftp的详细信息使用{0}命令；删除软件包vsftp使用{1}命令(不要带任何选项)。',
    blanks: [
      { accept: ['rpm -qi vsftp', 'rpm -qi vsftpd'] },
      { accept: ['rpm -e vsftp', 'rpm -e vsftpd'] }
    ],
    explanation: "rpm -qi vsftp；rpm -e vsftp。rpm -qi 显示软件包详细信息（-q 查询、-i 显示信息）；rpm -e 删除/卸载软件包（不带选项）。实际软件包名常为 vsftpd，本题题干写 vsftp，按题干作答。"
  },
  {
    id: 66,
    type: 'fill',
    stem: '目录结构只是一个逻辑概念，只有以{0}的方式，将目录结构与物理存储设备关联起来，才能通过目录结构访问磁盘上的数据。',
    blanks: [{ accept: ['挂载'] }],
    explanation: "挂载。Linux 中目录结构是逻辑概念，需要把分区挂载（mount）到目录上，才能通过目录访问物理存储。"
  },
  {
    id: 67,
    type: 'fill',
    stem: '磁盘分区使用的命令是{0}',
    blanks: [{ accept: ['fdisk', 'parted'] }],
    explanation: "fdisk。fdisk 用于磁盘分区；df 用于查看磁盘空间使用情况，不能分区。"
  },
  {
    id: 68,
    type: 'fill',
    stem: '要将/dev/sda5格式化成ext4分区，使用命令{0}',
    blanks: [{ accept: ['mkfs -t ext4 /dev/sda5', 'mkfs.ext4 /dev/sda5'] }],
    explanation: "mkfs -t ext4 /dev/sda5。mkfs -t ext4 指定文件系统类型并格式化分区；也可写作 mkfs.ext4 /dev/sda5。"
  },
  {
    id: 69,
    type: 'fill',
    stem: '随着磁盘的发展，RAID技术更侧重于提高磁盘容错功能与传输速率，以提升{0}。',
    blanks: [{ accept: ['磁盘性能'] }],
    explanation: "磁盘性能。RAID 技术通过容错和提升传输速率来提高磁盘性能。"
  },
  {
    id: 70,
    type: 'fill',
    stem: 'Vi编辑器中的插入模式和{0}模式之间不能直接切换。',
    blanks: [{ accept: ['底行'] }],
    explanation: "底行。Vi 的插入模式与底行模式不能直接切换，需要先回到命令模式。"
  },
  {
    id: 71,
    type: 'fill',
    stem: '通配符{0}(写中文)可以与任何单个字符匹配。',
    blanks: [{ accept: ['问号'] }],
    explanation: "问号。通配符 ? 匹配任意单个字符；* 匹配任意多个字符。"
  },
  {
    id: 72,
    type: 'fill',
    stem: 'Shell中全是使用数字命名的变量是{0}。',
    blanks: [{ accept: ['位置参数', '位置变量'] }],
    explanation: "位置参数（也接受\"位置变量\"）。Shell 中 $1、$2 等用数字命名，称为位置参数，用于接收命令行参数。"
  },
  {
    id: 73,
    type: 'fill',
    stem: 'Shell提供了{0}和{1}用于退出循环。',
    blanks: [{ accept: ['break'] }, { accept: ['continue'] }],
    explanation: "break；continue。break 退出整个循环；continue 跳过本次循环剩余语句，进入下一次循环。"
  },
  {
    id: 74,
    type: 'fill',
    stem: '使用grep命令搜索file文件中包含字符串"abc"的所有行，命令为{0}(答案中如果有双引号不要输入，默认自动添加双引号)。',
    blanks: [{ accept: ['grep abc file'] }],
    explanation: "grep abc file。grep 后接模式 abc 和文件名 file，搜索包含 abc 的行；题目说明双引号不用输入。"
  },
  {
    id: 75,
    type: 'fill',
    stem: '环境变量{0}是从Shell中查找命令的目录列表，{1}显示当前工作目录路径。',
    blanks: [{ accept: ['PATH'] }, { accept: ['pwd'] }],
    explanation: "PATH；pwd。PATH 是 Shell 查找命令的目录列表（环境变量）；pwd 命令显示当前工作目录路径。"
  },
  {
    id: 76,
    type: 'fill',
    stem: '在Shell中，{0}循环结构只有当条件为假时才会执行循环操作。',
    blanks: [{ accept: ['until'] }],
    explanation: "until。until 循环在条件为假时执行循环体，条件为真时退出；while 是条件为真时执行。"
  },
  {
    id: 77,
    type: 'fill',
    stem: 'Shell中的{0}(写中文)可以屏蔽Shell元字符的功能。',
    blanks: [{ accept: ['单引号'] }],
    explanation: "单引号。单引号内的字符都作为普通字符，屏蔽 Shell 元字符的特殊含义（如 *、?、$ 等）。"
  }
];
