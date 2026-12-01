/*
 * Copyright 2016 Google Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import JSZip from 'jszip/lib';

import {Util} from './util';


export const Zip = {
  createDownloadifyZipButton(element, options) {
    return new DownloadZipButton(element, options);
  }
};


let oxipngPromise = null;
function loadOxipng() {
  if (!oxipngPromise) {
    let dynamicImport = new Function('u', 'return import(u)');
    oxipngPromise = Promise.race([
      dynamicImport('https://esm.sh/@jsquash/oxipng@2.3.0'),
      new Promise((_, reject) => setTimeout(() => reject(new Error('oxipng load timeout (10000ms)')), 10000))
    ]).catch(err => {
      console.warn('Failed to load @jsquash/oxipng@2.3.0 from esm.sh; falling back to uncompressed PNG:', err);
      oxipngPromise = null;
      return null;
    });
  }
  return oxipngPromise;
}

class DownloadZipButton {
  constructor(element, options) {
    this.fileSpecs_ = [];
    this.el_ = element;
    this.el_.click(() => this.generateAndDownloadZipFile_());
    this.updateUI_();
  }

  setZipFilename(zipFilename) {
    this.zipFilename_ = zipFilename;
  }

  clear() {
    this.fileSpecs_ = [];
    this.updateUI_();
  }

  add(spec) {
    this.fileSpecs_.push(spec);
    this.updateUI_();
  }

  updateUI_() {
    if (this.fileSpecs_.length && !this.isGenerating_) {
      this.el_.removeAttr('disabled');
    } else {
      this.el_.attr('disabled', 'disabled');
    }
  }

  async generateAndDownloadZipFile_() {
    let filename = this.zipFilename_ || 'output.zip';
    if (!this.fileSpecs_.length) {
      return;
    }

    this.isGenerating_ = true;
    this.updateUI_();

    let oxipngOptimise = null;
    try {
      let mod = await loadOxipng();
      if (mod && typeof mod.optimise === 'function') {
        oxipngOptimise = mod.optimise;
      }
    } catch (err) {
      console.warn('Unexpected error initializing oxipng; falling back to uncompressed PNG:', err);
    }

    let zip = new JSZip();

    try {
      for (let fileSpec of this.fileSpecs_) {
        if (fileSpec.canvas) {
          let b64 = fileSpec.canvas.toDataURL().replace(/.*?;base64,/, '');
          if (oxipngOptimise) {
            try {
              let rawBin = atob(b64);
              let rawBytes = new Uint8Array(rawBin.length);
              for (let i = 0; i < rawBin.length; i++) rawBytes[i] = rawBin.charCodeAt(i);
              let optBuf = await oxipngOptimise(rawBytes.buffer, { level: 3 });
              zip.file(fileSpec.name, optBuf);
            } catch (err) {
              console.warn(`oxipng optimization failed for ${fileSpec.name}; using uncompressed PNG:`, err);
              zip.file(fileSpec.name, b64, {base64: true});
            }
          } else {
            zip.file(fileSpec.name, b64, {base64: true});
          }
          // Yield to keep the UI thread responsive while optimizing PNGs
          await new Promise((r) => setTimeout(r, 0));
        } else {
          zip.file(fileSpec.name, fileSpec.textData);
        }
      }

      let blob = await zip.generateAsync({type: 'blob'});
      Util.downloadFile(blob, filename);
    } catch (error) {
      console.error(error);
    } finally {
      this.isGenerating_ = false;
      this.updateUI_();
    }
  }
}
