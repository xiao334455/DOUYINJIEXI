export default function handler(req, res) {
  // 设置CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>抖音解析服务 - Vercel版</title>
        <meta charset="utf-8">
        <style>
            body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; }
            .status { background: #d4edda; padding: 15px; border-radius: 5px; margin: 20px 0; }
            input { width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ddd; border-radius: 5px; }
            button { background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; }
            .result { background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 10px 0; border: 1px solid #ddd; }
            .success { border-color: green; }
            .error { border-color: red; }
            .url-box { background: #e9ecef; padding: 10px; border-radius: 4px; margin: 5px 0; font-family: monospace; font-size: 12px; word-break: break-all; }
        </style>
    </head>
    <body>
        <h1>🎥 抖音解析服务 - Vercel版</h1>
        
        <div class="status">
            <h3>✅ 服务运行正常</h3>
            <p>部署平台: Vercel</p>
            <p>API地址: <code>POST /dy/api/de-url</code></p>
        </div>
        
        <h3>支持的链接格式:</h3>
        <ul>
            <li>https://v.douyin.com/xxxxxx/</li>
            <li>https://www.douyin.com/video/1234567890</li>
            <li>https://www.douyin.com/discover?modal_id=1234567890</li>
        </ul>
        
        <h3>测试解析:</h3>
        <input type="text" id="testUrl" placeholder="输入抖音链接..." value="https://www.douyin.com/discover?modal_id=7549747832157228327">
        <button onclick="testParse()">测试解析</button>
        <div id="result"></div>
        
        <script>
            async function testParse() {
                const url = document.getElementById('testUrl').value;
                const resultDiv = document.getElementById('result');
                
                if (!url) {
                    alert('请输入链接');
                    return;
                }
                
                resultDiv.innerHTML = '<div class="result">⏳ 解析中...</div>';
                
                try {
                    const response = await fetch('/dy/api/de-url', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({
                            share_url: url,
                            de_type: 1
                        })
                    });
                    
                    const data = await response.json();
                    
                    let html = '';
                    if (data.code === 0) {
                        html = '<div class="result success">' +
                               '<h4>✅ 解析成功</h4>' +
                               '<p><strong>描述:</strong> ' + (data.data.desc || '无') + '</p>' +
                               '<p><strong>作者:</strong> ' + (data.data.author?.nickname || '无') + '</p>';
                        
                        if (data.data.video_id) {
                            html += '<p><strong>Video ID:</strong></p>' +
                                   '<div class="url-box">' + data.data.video_id + '</div>';
                        }
                        
                        if (data.data.play_url) {
                            html += '<p><strong>播放链接:</strong></p>' +
                                   '<div class="url-box">' + data.data.play_url + '</div>' +
                                   '<p><a href="' + data.data.play_url + '" target="_blank">点击测试链接</a></p>';
                        }
                        
                        html += '</div>';
                    } else {
                        html = '<div class="result error">' +
                               '<h4>❌ 解析失败</h4>' +
                               '<p>' + data.msg + '</p>' +
                               '</div>';
                    }
                    
                    resultDiv.innerHTML = html;
                    
                } catch (error) {
                    resultDiv.innerHTML = '<div class="result error">' +
                                          '<h4>❌ 请求失败</h4>' +
                                          '<p>' + error.message + '</p>' +
                                          '</div>';
                }
            }
        </script>
    </body>
    </html>
  `);
}