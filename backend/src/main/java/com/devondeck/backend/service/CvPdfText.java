package com.devondeck.backend.service;

import java.io.IOException;
import java.io.Writer;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public final class CvPdfText {
    private CvPdfText() {}

    public static String extract(byte[] document) {
        try (PDDocument pdf = PDDocument.load(document)) {
            if (!pdf.getCurrentAccessPermission().canExtractContent()) {
                throw new IOException("Text extraction is restricted.");
            }
            PDFTextStripper stripper = new PDFTextStripper();
            stripper.setSortByPosition(true);
            stripper.setEndPage(40);
            StringBuilder text = new StringBuilder();
            Writer destination = new Writer() {
                @Override public void write(char[] chars, int start, int length) throws IOException {
                    if (length > 80000 - text.length()) throw new IOException("CV text exceeds the import limit.");
                    text.append(chars, start, length);
                }
                @Override public void flush() {}
                @Override public void close() {}
            };
            stripper.writeText(pdf, destination);
            return text.toString();
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.UNPROCESSABLE_ENTITY, "Cannot extract text from this PDF.", e);
        }
    }
}
