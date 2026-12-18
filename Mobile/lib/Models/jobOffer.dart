class JobOffer {
  final int id;
  final String title;
  final String description;
  final String companyName;
  final String? location;
  final String contractType;
  final List<String> requiredSkills;
  final String? deadline;
  final String status;

  const JobOffer({
    required this.id,
    required this.title,
    required this.description,
    required this.companyName,
    this.location,
    required this.contractType,
    required this.requiredSkills,
    this.deadline,
    required this.status,
  });

  factory JobOffer.fromJson(Map<String, dynamic> json) {
    return JobOffer(
      id: json['id'] as int,
      title: json['title'] as String? ?? '',
      description: json['description'] as String? ?? '',
      companyName: json['companyName'] as String? ?? '',
      location: json['location'] as String?,
      contractType: json['contractType'] as String? ?? 'CDI',
      requiredSkills: (json['requiredSkills'] as List<dynamic>? ?? [])
          .map((skill) => skill.toString())
          .toList(),
      deadline: json['deadline'] as String?,
      status: json['status'] as String? ?? 'PUBLISHED',
    );
  }
}