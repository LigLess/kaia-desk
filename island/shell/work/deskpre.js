/* 펼친 KAIA DESK 창 전용: '인쇄 · PDF'를 누르면 화면 그대로 PDF 파일로 저장해요 (알약 안에서는 브라우저 인쇄 미리보기가 없어서) */
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('kaiaShell', { pdf: (name) => ipcRenderer.invoke('desk-pdf', String(name || 'KAIA 문서.pdf')) });
