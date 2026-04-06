function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
      .setTitle('My Sanctuary - Digital Diary')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function saveNoteToDrive(noteData) {
  // ★ ここに保存先のGoogle DriveフォルダIDを指定します ★
  const FOLDER_ID = '1hP4KvDmorIjWuEnKLU2JOAlWic4HXB58'; 
  
  try {
    let folder;
    if (FOLDER_ID && FOLDER_ID !== 'ここにフォルダIDを入れてください') {
      folder = DriveApp.getFolderById(FOLDER_ID);
    } else {
      folder = DriveApp.getRootFolder(); // 指定がない場合はマイドライブ直下に保存されます
    }
    
    // タグを文字列化して結合
    const tagsString = noteData.tags.join(' ');
    
    // ドキュメントを作成 ("タイトル" という名前のドキュメントが作られます)
    const doc = DocumentApp.create(noteData.title);
    const docId = doc.getId();
    
    // 内容を書き込む
    const body = doc.getBody();
    
    // タイトルとタグの挿入
    body.insertParagraph(0, noteData.title).setHeading(DocumentApp.ParagraphHeading.HEADING1);
    if(noteData.tags.length > 0) {
      body.appendParagraph(tagsString).setForegroundColor('#905260');
    }
    body.appendParagraph('----------------------------------------');
    
    // メインのメモ内容を挿入
    body.appendParagraph(noteData.content);
    
    doc.saveAndClose();
    
    // 作成されたドキュメントを指定のフォルダに移動し、ルートからは消す
    const file = DriveApp.getFileById(docId);
    file.moveTo(folder);
    
    return { success: true, url: doc.getUrl() };
  } catch (e) {
    throw new Error('ドキュメントの保存に失敗しました: ' + e.toString());
  }
}
