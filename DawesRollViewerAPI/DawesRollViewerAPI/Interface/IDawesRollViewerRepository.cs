using DawesRollViewerAPI.Model;
using Microsoft.AspNetCore.Mvc;

namespace DawesRollViewerAPI.Interface
{
    public interface IDawesRollViewerRepository
    {
        Task<Indian> GetIndianByID(int? IndianID, string TribeRelationship);
        Task<Cherokee> GetCherokeeIndianByID(int? IndianID, string TribeRelationship);
        Task<Choctaw> GetChoctawIndianByID(int? IndianID, string TribeRelationship);
        Task<Chickasaw> GetChickasawIndianByID(int? IndianID, string TribeRelationship);
        Task<Creek> GetCreekIndianByID(int? IndianID, string TribeRelationship);
        Task<Seminole> GetSeminoleIndianByID(int? IndianID, string TribeRelationship);
        Task<Catawba> GetCatawbaIndianByID(int? IndianID, string TribeRelationship);
        Task<GuionMiller> GetGuionMillerIndianByID(int? IndianID, string TribeRelationship);
        Task<List<Indian>> GetAllIndians();
        Task<List<Choctaw>> GetAllChoctawIndians();
        Task<List<Cherokee>> GetAllCherokeeIndians();
        Task<List<Creek>> GetAllCreekIndians();
        Task<List<Chickasaw>> GetAllChickasawIndians();
        Task<List<Seminole>> GetAllSeminoleIndians();
        Task<List<Catawba>> GetAllCatawbaIndians();
        Task<List<GuionMiller>> GetAllGuionMillerIndians();
    }
}
