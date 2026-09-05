#!/bin/build
# ossutil 使用指南：https://help.aliyun.com/zh/oss/developer-reference/ossutil-1/?spm=a2c4g.11186623.0.0.313c4e3eWNpk7y

# 定义变量
# BUILD_ENV="prod" # 打包环境 prod，daily
# BUILD_BRANCH="0.0.1" # 打包分支
# BUCKET_NAME="front-end-daily"    # 替换为你的 OSS Bucket 名称

BUILD_ENV=$1
BUILD_BRANCH=$2
BUCKET_NAME=$3

BUCKET_PATH="admin"    # 替换为你的 OSS Bucket 名称
OSS_PATH="oss://$BUCKET_NAME/$BUCKET_PATH/"  # 替换为你要上传的 OSS 路径
LOCAL_BUILD_DIR="build"               # React 项目打包输出的本地目录
HTML_CACHE_CONTROL="no-cache"         # .html 文件的 Cache-Control 值

# 1. 打包 React 项目
echo "正在安装项目依赖..."
yarn || { echo "依赖安装失败！"; exit 1; }

echo "正在打包 React 项目..."
if [ $BUILD_ENV = "daily" ]; then
  # 如果条件为真，执行这段代码
  yarn build:daily || { echo "React 项目打包失败！"; exit 1; }
else
  # 如果条件为假，执行这段代码
  yarn build || { echo "React 项目打包失败！"; exit 1; }
fi

# 2. 压缩 .js 文件为 gzip 格式
echo "正在压缩 .js 文件..."
find "$LOCAL_BUILD_DIR" -type f -name "*.js" -exec gzip -k -f {} \; || { echo "压缩 .js 文件失败！"; exit 1; }

# 3. 上传非 .html 文件到 OSS 分支目录（包括 .js.gz 文件）
echo "正在上传非 .html 文件到 OSS..."
ossutil cp -r -f "$LOCAL_BUILD_DIR/" "$OSS_PATH$BUILD_BRANCH/" --exclude "*.html" --include "*.gz" || { echo "文件上传失败！"; exit 1; }

# 4. 上传 .js.gz 文件到分支目录 并设置 Content-Encoding 为 gzip
echo "正在上传 .js.gz 文件并设置 Content-Encoding 为 gzip..."
for file in $(find "$LOCAL_BUILD_DIR" -type f -name "*.js.gz"); do
    relative_path=${file#"$LOCAL_BUILD_DIR/"}  # 获取相对路径
    uncompressed_file="${relative_path%.gz}"   # 去掉 .gz 后缀
    ossutil cp -r -f "$file" "$OSS_PATH$BUILD_BRANCH/$uncompressed_file" --meta "Content-Encoding:gzip" || { echo "$file 上传失败！"; exit 1; }
done

# 5. 上传 .html 文件到分支目录 并设置 Cache-Control 为 no-cache
echo "正在上传 .html 文件并设置 Cache-Control 为 no-cache..."
for file in $(find "$LOCAL_BUILD_DIR" -type f -name "*.html"); do
    relative_path=${file#"$LOCAL_BUILD_DIR/"}  # 获取相对路径
    ossutil cp -r -f "$file" "$OSS_PATH$BUILD_BRANCH/$relative_path" --meta "Cache-Control:$HTML_CACHE_CONTROL" || { echo "$file 上传失败！"; exit 1; }
done

# 6. 上传 .html 文件 到 根目录 并设置 Cache-Control 为 no-cache
echo "正在上传 .html 文件并设置 Cache-Control 为 no-cache..."
for file in $(find "$LOCAL_BUILD_DIR" -type f -name "*.html"); do
    relative_path=${file#"$LOCAL_BUILD_DIR/"}  # 获取相对路径
    ossutil cp -r -f "$file" "$OSS_PATH$relative_path" --meta "Cache-Control:$HTML_CACHE_CONTROL" || { echo "$file 上传失败！"; exit 1; }
done

echo "上传完成！"
