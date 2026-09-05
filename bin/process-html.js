const fs = require('fs');
const path = require('path');

// 为了适配阿里云oss二级目录的打包规则，需要把ice导出的abc.html更改为abc/index.html。

// 处理指定目录下的文件（递归版本）
function processDirectory(directoryPath) {
  // 读取目录下的所有文件
  fs.readdir(directoryPath, (err, files) => {
    if (err) {
      console.error('读取目录错误:', err);
      return;
    }

    // 遍历所有文件
    files.forEach((file) => {
      const filePath = path.join(directoryPath, file);

      // 检查是否是文件或目录
      fs.stat(filePath, (err, stats) => {
        if (err) {
          console.error('获取文件状态错误:', err);
          return;
        }

        if (stats.isDirectory()) {
          // 如果是目录，递归处理
          processDirectory(filePath);
        } else if (stats.isFile() && path.extname(file) === '.html' && file.toLowerCase() !== 'index.html') {
          // 处理HTML文件
          const fileName = path.basename(file, '.html');
          const newDirPath = path.join(directoryPath, fileName);
          const newFilePath = path.join(newDirPath, 'index.html');

          // 检查文件夹是否已存在
          if (fs.existsSync(newDirPath)) {
            // 如果文件夹已存在，直接复制文件
            fs.copyFile(filePath, newFilePath, (err) => {
              if (err) {
                console.error('复制文件错误:', err);
                return;
              }
              console.log(`成功复制文件: ${file} -> ${newFilePath}`);
            });
          } else {
            // 如果文件夹不存在，创建文件夹后复制文件
            fs.mkdir(newDirPath, { recursive: true }, (err) => {
              if (err) {
                console.error('创建文件夹错误:', err);
                return;
              }

              fs.copyFile(filePath, newFilePath, (err) => {
                if (err) {
                  console.error('复制文件错误:', err);
                  return;
                }
                console.log(`成功创建文件夹并复制文件: ${file} -> ${newFilePath}`);
              });
            });
          }
        }
      });
    });
  });
}

// 使用示例
const targetDirectory = './build'; // 当前目录，可以修改为其他目录路径
processDirectory(targetDirectory);
