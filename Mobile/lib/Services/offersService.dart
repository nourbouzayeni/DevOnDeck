import '../api.dart';
import '../Models/jobOffer.dart';

class OffersService {
  final Api api;

  OffersService(this.api);

  Future<List<JobOffer>> getMine() async {
    final result = await api.list('/offers/mine');
    return result.map(JobOffer.fromJson).toList();
  }

  Future<void> create(Map<String, dynamic> offer) async {
    await api.request(
      '/offers',
      method: 'POST',
      data: offer,
    );
  }

  Future<void> update(int id, Map<String, dynamic> offer) async {
    await api.request(
      '/offers/$id',
      method: 'PUT',
      data: offer,
    );
  }

  Future<void> changeStatus(int id, String status) async {
    await api.request(
      '/offers/$id/status?value=$status',
      method: 'PATCH',
    );
  }

  Future<void> delete(int id) async {
    await api.request(
      '/offers/$id',
      method: 'DELETE',
    );
  }
}
