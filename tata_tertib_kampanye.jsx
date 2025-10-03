import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AlertCircle } from "lucide-react";

export default function TataTertibKampanye() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <Card className="shadow-lg rounded-2xl border-2 border-gray-200">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-gray-800">
            Tata Tertib Kampanye Pemilihan Ketua RT 001 RW 013
          </CardTitle>
          <p className="text-gray-600">Periode 2025 – 2028</p>
        </CardHeader>
        <Separator className="my-4" />

        <CardContent className="space-y-6 text-gray-700">
          <div>
            <h3 className="font-semibold text-lg">Waktu Kampanye</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Hanya boleh dilakukan sesuai jadwal panitia: <b>3 – 5 Oktober 2025</b>.</li>
              <li>Setelah masa kampanye berakhir, seluruh kegiatan kampanye wajib dihentikan.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Bentuk Kampanye</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Diperbolehkan: tatap muka, selebaran, spanduk, pamflet, WhatsApp Group.</li>
              <li>Wajib dilakukan secara sopan, tertib, dan tidak mengganggu lingkungan.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Isi Kampanye</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Berisi penyampaian visi, misi, dan program kerja.</li>
              <li>Dilarang mengandung fitnah, hoaks, SARA, kampanye hitam, atau menyerang pribadi.</li>
              <li>Tidak boleh menjanjikan imbalan atau hadiah.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Etika Kampanye</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Menjunjung tinggi persaudaraan dan kekeluargaan.</li>
              <li>Dilarang melakukan intimidasi atau paksaan dalam memilih.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Larangan</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Tidak menggunakan fasilitas umum tanpa izin panitia.</li>
              <li>Tidak membawa atribut partai politik.</li>
              <li>Tidak menggunakan pengeras suara secara berlebihan.</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg">Sanksi</h3>
            <ul className="list-disc list-inside ml-4">
              <li>Teguran tertulis dari panitia.</li>
              <li>Apabila melanggar berulang, hak kampanye dapat dicabut.</li>
            </ul>
          </div>

          <div className="flex items-start space-x-2 bg-yellow-50 border border-yellow-300 p-3 rounded-xl">
            <AlertCircle className="text-yellow-600 mt-1" />
            <p className="text-sm text-gray-700">
              <b>Catatan:</b> Segala hal yang belum diatur dalam tata tertib ini akan diputuskan oleh panitia bersama warga.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
